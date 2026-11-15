import React, { useState } from "react"

import { addCustomer } from "../providers/provider"

export const CustomerForm = ({ onCustomerAdded }) => {
    const [fullName, setFullName] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        const newCustomer = {
            name: fullName,
        }

        addCustomer(newCustomer)
            .then(data => {
                onCustomerAdded(data);
                setFullName('');
            })
            .catch((err) => console.error(err))
    }

    const handleChange = (e) => {
        setFullName(e.target.value)
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full name:
                <input type="text" id="fullName" value={fullName} onChange={handleChange} required />
            </label>
            <button type="submit">Add customer</button>
        </form>
    )
}