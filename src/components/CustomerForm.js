import React, { useState, useEffect } from "react"

import { addCustomer, getAddresses } from "../providers/provider"

export const CustomerForm = ({ onCustomerAdded }) => {
    const [fullName, setFullName] = useState('')
    const [addressId, setAddressId] = useState('');
    const [addresses, setAddresses] = useState([])


    useEffect(() => {
        getAddresses()
            .then(data => setAddresses(data))
        // .catch(() => setError("Failed to load data"))
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();

        const newCustomer = {
            name: fullName,
            addressId: addressId,
        }

        addCustomer(newCustomer)
            .then(data => {
                onCustomerAdded(data);
                setFullName('');
            })
            .catch((err) => console.error(err))
    }

    const handleFullNameChange = (e) => {
        setFullName(e.target.value)
    }

    const handleAddressIdChange = (e) => {
        setAddressId(e.target.value)
        console.log(e.target.value)
    }
    console.log('test')

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full name:
                <input type="text" id="fullName" value={fullName} onChange={handleFullNameChange} required />
            </label>
            <select onChange={handleAddressIdChange}>
                <option value="">Select an address</option>
                {addresses.map(address => <option key={address.id} value={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</option>)}
            </select>
            <button type="submit">Add customer</button>
        </form>
    )
}