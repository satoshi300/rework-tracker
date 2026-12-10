import React, { useState } from "react";

import { addAddress } from "../providers/provider";

import '../styles/AddressForm.css'

export const AddressForm = ({ onAddressAdded, initialAddress }) => {
    const [streetAddress, setStreetAddress] = useState(initialAddress?.streetAddress ?? '');
    const [postcode, setPostcode] = useState(initialAddress?.postcode ?? '');
    const [suburb, setSuburb] = useState(initialAddress?.suburb ?? '');
    const [State, setState] = useState(initialAddress?.state ?? '');

    const handleSubmit = (e) => {
        e.preventDefault();
        const newAddress = {
            streetAddress: streetAddress,
            suburb: suburb,
            postcode: postcode,
            state: State,
        }

        addAddress(newAddress)
            .then(data => {
                onAddressAdded(data);
                setStreetAddress('');
                setPostcode('');
                setSuburb('');
                setState('');
            })
            .catch((err) => console.error(err))
    }

    const handleChange = (e) => {
        setState(e.target.value)

    }

    return (
        <form className="address-form" onSubmit={handleSubmit}>
            <label className="address-form__label" htmlFor="streetAddress">Address:
                <input className="address-form__input" type="text" id="streetAddress" value={streetAddress} onChange={(e) => setStreetAddress(e.target.value)} required />
            </label>
            <label className="address-form__label" htmlFor="suburb">Suburb:
                <input className="address-form__input" type="text" id="suburb" value={suburb} onChange={(e) => setSuburb(e.target.value)} required />
            </label>
            <label className="address-form__label" htmlFor="postcode">Postcode:
                <input className="address-form__input" type="text" id="postcode" value={postcode} onChange={(e) => setPostcode(e.target.value)} required />
            </label>
            <label className="address-form__label" htmlFor="addressState">State:
                <select className="address-form__input" name="addressState" id="addressState" value={State} onChange={handleChange} required>
                    <option value="">Select a state</option>
                    <option value="QLD">QLD</option>
                    <option value="NSW">NSW</option>
                    <option value="SA">SA</option>
                    <option value="TAS">TAS</option>
                    <option value="NT">NT</option>
                    <option value="VIC">VIC</option>
                </select>
            </label>
            <button className="address-form__button" type="submit">Add address</button>
        </form>
    )
}