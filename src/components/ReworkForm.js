import React, { useState } from "react";


function ReworkForm({ customers, addresses, onReworkAdded }) {

    const [jobNumber, setJobNumber] = useState('');
    const [scheduledAt, setScheduledAt] = useState('')
    const [customerId, setCustomerId] = useState('')
    const [addressId, setAddressId] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();

        const newRework = {
            jobNumber: jobNumber,
            scheduledAt: scheduledAt,
            customerId: customerId,
            addressId: addressId,
            paidAmount: null,
            isPaid: false,
            status: 'Scheduled',
            notes: '',
        }
        console.log(newRework)

        fetch('http://localhost:3000/reworks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newRework)
        })
            .then(resp => resp.json())
            .then(data => {
                onReworkAdded(data);
                setJobNumber('');
                setCustomerId('');
                setAddressId('');
                setScheduledAt('');
            })
            .catch((err) => console.error(err))
    };

    const handleChange = (e) => {
        setJobNumber(e.target.value)
    }

    const handleDateChange = (e) => {
        setScheduledAt(e.target.value)
    }


    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="jobNumber">Job number: <input type="text" id="jobNumber" value={jobNumber} onChange={handleChange} required /></label>
            <label htmlFor="date">Date: <input type="datetime-local" id="date" value={scheduledAt} onChange={handleDateChange} required /></label>

            <label htmlFor="customerId">Customer:
                <select name="customers" id="customerId" value={customerId} onChange={e => setCustomerId(e.target.value)} required>
                    <option value="">Select a customer</option>
                    {customers.map(customer => <option key={customer.id} value={customer.id} >{customer.name}</option>)}
                </select>
            </label>
            <label htmlFor="addressId">Address:
                <select name="addresses" id="addressId" value={addressId} onChange={e => setAddressId(e.target.value)} required>
                    <option value="">Select an address</option>
                    {addresses.map(address => <option key={address.id} value={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</option>)}
                </select>
            </label>
            <button type="submit">Submit</button>
        </form>
    )

}

export default ReworkForm;