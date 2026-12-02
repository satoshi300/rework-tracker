import { useEffect, useState } from "react";
import data from "../calendarData";
import ICAL from "ical.js";
import { isSetRework, addRework, getAddresses, isSetCustomer, isSetAddress, addAddress, addCustomer } from "../providers/provider";
import { AddressForm } from "./AddressForm";


export const LoadOutlookComponent = () => {

    const [importedReworks, setImportedReworks] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [error, setError] = useState('');
    const [addressCreationEventId, setAddressCreationEventId] = useState(null);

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

        for (const vevent of vevents) {
            const event = new ICAL.Event(vevent);
            const jobNumber = event.summary.split(' ')[0];
            const customerName = event.summary.split(': ')[1];
            const location = event.location ?? '';
            const addressLines = location.split('\n').map(line => line.trim());
            const stateAndPostcode = (addressLines[2] ?? '').split(' ');
            const isPostcodeOnly = /^\d{4}$/.test(stateAndPostcode[0] ?? '');


            // podobnie z customer dodac tylko name 
            const suggestedName = {
                name: customerName,
            }


            if (!customerName?.trim()) {
                continue;
            }

            const suggestedAddress = {
                streetAddress: normalize(addressLines[0] ?? ''),
                suburb: normalize(addressLines[1] ?? ''),
                // state: normalize(isPostcodeOnly ? '' : (stateAndPostcode[0] ?? '')),
                state: normalize(isPostcodeOnly ? 'QLD' : (stateAndPostcode[0] || 'QLD')).toUpperCase(),
                postcode: normalize(isPostcodeOnly
                    ? (stateAndPostcode[0] ?? '')
                    : (stateAndPostcode[1] ?? ''))
            };

            // podobnie bedziemy sprawdzac dostepnbosc klienta tylko jeden warunek name

            const restAddress = await isSetAddress(suggestedAddress.streetAddress, suggestedAddress.postcode, suggestedAddress.suburb)
            console.log(restAddress, 'address')


            const restCustomerName = await isSetCustomer(suggestedName.name)

            // podobny warunek bedzie w customer, jelsi istnieje to pobieramy ID jaesli nie to tworzymy i zapisujemy ID utwrzonego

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

            const scheduledAt = event.startDate.toJSDate();

            // const normalizedLocation = location.toLowerCase().trim().replace(/\s+/g, ' ')

            // const scheduledAt = event.startDate.toJSDate().toLocaleString('en-AU', {
            //     timeZone: 'Australia/Brisbane'
            // });


            if (event.summary.includes("Rework / Warranty")) {


                // const matchingAddress = addresses.filter(address => {
                //     const streetMatches =
                //         normalize(address.streetAddress) === normalize(suggestedAddress.streetAddress);

                //     const suburbMatches =
                //         normalize(address.suburb) === normalize(suggestedAddress.suburb);

                //     const postcodeMatches =
                //         normalize(address.postcode) === normalize(suggestedAddress.postcode);

                //     const stateMatches =
                //         normalize(suggestedAddress.state) === '' ||
                //         normalize(address.state) === normalize(suggestedAddress.state);

                //     return streetMatches && suburbMatches && postcodeMatches && stateMatches;
                // });

                // let addressId = null;

                // if (matchingAddress.length === 1) {
                //     addressId = matchingAddress[0].id
                // }

                // console.log(normalizedLocation, matchingAddress);

                // add customerId
                const importedRework = {
                    jobNumber: jobNumber,
                    // customerName: customerName,
                    // location: location,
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


                // if (parseDate > timestamp) {
                // parsedReworks.push(importedRework)
                isSetRework(jobNumber)
                    .then(resp => {
                        if (!resp) {
                            addRework(importedRework)
                        }
                    })
                // }
            }
        }
        setImportedReworks(parsedReworks)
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
            <button type="button" onClick={handleDownload}>Download Calendar</button>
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

