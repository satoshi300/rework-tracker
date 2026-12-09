import React, { useState, useEffect } from "react"

import { addCustomer, getAddresses } from "../providers/provider"
import '../styles/CustomerForm.css'

export const CustomerForm = ({ loadCustomers }) => {
    const [fullName, setFullName] = useState('')
    const [addressId, setAddressId] = useState('');
    const [addresses, setAddresses] = useState([])


    useEffect(() => {
        getAddresses()
            .then(data => setAddresses(data))
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();

        const newCustomer = {
            name: fullName,
            addressId: addressId,
        }

        addCustomer(newCustomer)
            .then(data => {
                loadCustomers();
                setFullName('');
            })
            .catch((err) => console.error(err))
    }

    const handleFullNameChange = (e) => {
        setFullName(e.target.value)
    }

    const handleAddressIdChange = (e) => {
        setAddressId(e.target.value)
    }

    return (
        <form className="customer-form" onSubmit={handleSubmit}>
            <label className="customer-form__field" htmlFor="fullName">Full name:
                <input className="customer-form__input" type="text" id="fullName" value={fullName} onChange={handleFullNameChange} required />
            </label>
            <label className="customer-form__field" htmlFor="customerAddressId">
                Address:
                <select
                    className="customer-form__input customer-form__input"
                    id="customerAddressId"
                    onChange={handleAddressIdChange}
                >    <option value="">Select an address</option>
                {addresses.map(address => <option key={address.id} value={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</option>)}</select></label>
           
            <button className="customer-form__button" type="submit">Add customer</button>
        </form>
    )
}