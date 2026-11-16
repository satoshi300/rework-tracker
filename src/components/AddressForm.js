import React, { useState } from "react"

import { addAddress } from "../providers/provider"

export const AddressForm = ({ onAddressAdded }) => {
    const [streetAddress, setStreetAddress] = useState('');
    const [postcode, setPostcode] = useState('');
    const [suburb, setSuburb] = useState('');
    const [region, setRegion] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const newAddress = {
            streetAddress: streetAddress,
            suburb: suburb,
            postcode: postcode,
            state: region,
        }

        addAddress(newAddress)
            .then(data => {
                onAddressAdded(data);
                setStreetAddress('');
                setPostcode('');
                setSuburb('');
                setRegion('');
            })
            .catch((err) => console.error(err))
    }

    const handleChange = (e) => {
        setRegion(e.target.value)

    }

    return (
        <form onSubmit={handleSubmit}>

            <label htmlFor="streetAddress">Address:
                <input type="text" id="streetAddress" value={streetAddress} onChange={(e) => setStreetAddress(e.target.value)} required />
            </label>
            <label htmlFor="suburb">Suburb:
                <input type="text" id="suburb" value={suburb} onChange={(e) => setSuburb(e.target.value)} required />
            </label>
            <label htmlFor="postcode">Postcode:
                <input type="text" id="postcode" value={postcode} onChange={(e) => setPostcode(e.target.value)} required />
            </label>
            <label htmlFor="addressState">State:
                <select name="addressState" id="addressState" value={region} onChange={handleChange} required>
                    <option value="">Select a state</option>
                    <option value="QLD">QLD</option>
                    <option value="NSW">NSW</option>
                    <option value="SA">SA</option>
                    <option value="TAS">TAS</option>
                    <option value="NT">NT</option>
                    <option value="VIC">VIC</option>
                </select>
            </label>
            <button type="submit">Add address</button>
        </form>
    )
}