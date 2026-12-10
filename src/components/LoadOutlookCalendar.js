import { useEffect, useState } from "react";
import data from "../calendarData";
import ICAL from "ical.js";
import { isSetRework, addRework, getAddresses, isSetCustomer, isSetAddress, addAddress, addCustomer } from "../providers/provider";
import { AddressForm } from "./AddressForm";
import '../styles/LoadOutlookCalendar.css'


export const LoadOutlookComponent = ({ onImportFinished }) => {

    const [importedReworks, setImportedReworks] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [error, setError] = useState('');
    const [addressCreationEventId, setAddressCreationEventId] = useState(null);
    const [totalReworks, setTotalReworks] = useState(0);
    const [totalLoadedReworks, setTotalLoadedReworks] = useState(0);

    useEffect(() => {
        isSetRework('MAW1001')
            .then(data => console.log(data))

        isSetRework('MAW1001kdlmgvkled')
            .then(data => console.log(data))
    }, [])

    useEffect(() => {
        getAddresses()
            .then(data => {
                setAddresses(data);
            })
            .catch(() => setError("Failed to load addresses"));
    }, [])


    const handleDownload = async () => {
        const icsText = data;
        console.log(icsText)
        const jcalData = ICAL.parse(icsText);
        const comp = new ICAL.Component(jcalData);
        const vevents = comp.getAllSubcomponents('vevent');

        const parsedReworks = []

        const normalize = value =>
            String(value ?? '').toLowerCase().trim().replace(/\s+/g, ' ');

        let total = 0;
        let loaded = 0;

        for (const vevent of vevents) {
            const event = new ICAL.Event(vevent);
            const jobNumber = event.summary.split(' ')[0];
            const customerName = event.summary.split(': ')[1];
            const location = event.location ?? '';
            const addressLines = location.split('\n').map(line => line.trim());
            const stateAndPostcode = (addressLines[2] ?? '').split(' ');
            const isPostcodeOnly = /^\d{4}$/.test(stateAndPostcode[0] ?? '');

            const suggestedName = {
                name: customerName,
            }

            if (!customerName?.trim()) {
                continue;
            }

            const suggestedAddress = {
                streetAddress: normalize(addressLines[0] ?? ''),
                suburb: normalize(addressLines[1] ?? ''),
                state: normalize(isPostcodeOnly ? 'QLD' : (stateAndPostcode[0] || 'QLD')).toUpperCase(),
                postcode: normalize(isPostcodeOnly
                    ? (stateAndPostcode[0] ?? '')
                    : (stateAndPostcode[1] ?? ''))
            };

            const restAddress = await isSetAddress(suggestedAddress.streetAddress, suggestedAddress.postcode, suggestedAddress.suburb)
            console.log(restAddress, 'address')

            const restCustomerName = await isSetCustomer(suggestedName.name)

            if (restAddress) {
                suggestedAddress.id = restAddress;
            } else {
                const resp = await addAddress(suggestedAddress)
                suggestedAddress.id = resp.id
            }

            if (restCustomerName) {
                suggestedName.id = restCustomerName;
            } else {
                const resp = await addCustomer(suggestedName)
                suggestedName.id = resp.id
            }
            // suggestedName.id = suggestedAddress.id

            const scheduledAt = event.startDate.toJSDate();

            if (event.summary.includes("Rework / Warranty")) {
                total++;


                const importedRework = {
                    jobNumber: jobNumber,
                    scheduledAt: scheduledAt,
                    addressId: suggestedAddress.id,
                    customerId: suggestedName.id,
                    uid: event.uid,
                }

                const timestamp = Date.now();
                const parseDate = Date.parse(scheduledAt);
                console.log(timestamp)
                console.log(parseDate)
                console.log('===')


                const reworkExists = await isSetRework(jobNumber);

                if (!reworkExists) {
                    loaded++;
                    await addRework(importedRework);
                }

            }
        }
        setImportedReworks(parsedReworks)
        setTotalReworks(total)
        setTotalLoadedReworks(loaded)
        onImportFinished();
    }

    const handleAddressSelect = (eventId, selectedAddressId) => {
        setImportedReworks(importedReworks.map(rework => rework.uid === eventId ? { ...rework, addressId: selectedAddressId } : rework))
    }

    const handleAddressAdded = (newAddress) => {
        setAddresses([...addresses, newAddress])
        handleAddressSelect(addressCreationEventId, newAddress.id)
        setAddressCreationEventId(null);
    }

    return (
        <>

            <button className="load-outlook-calendar__button" type="button" onClick={handleDownload}>Download Calendar loaded {totalLoadedReworks} / total {totalReworks}</button>
            {error && <p>{error}</p>}
            <ul>
                {importedReworks.map(rework => <li key={rework.uid}>{rework.jobNumber} {rework.customerName} {rework.location} {rework.scheduledAt.toLocaleString('en-AU', { timeZone: 'Australia/Brisbane' })} {rework.addressId ? "Address matched" : "Address needs review"}
                    {!rework.addressId && <select onChange={(e) => handleAddressSelect(rework.uid, e.target.value)}>
                        <option value="">Select an address</option>
                        {addresses.map(address => <option key={address.id} value={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</option>)}
                    </select>}
                    {addressCreationEventId === rework.uid && <AddressForm initialAddress={rework.suggestedAddress} onAddressAdded={handleAddressAdded} />}
                    {!rework.addressId && addressCreationEventId !== rework.uid && (
                        <button
                            type="button"
                            onClick={() => setAddressCreationEventId(rework.uid)}
                        >
                            Add new Address
                        </button>
                    )}
                </li>)}
            </ul>
        </>
    )

}

