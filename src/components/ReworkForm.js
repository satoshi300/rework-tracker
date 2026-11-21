import React, { useState, useEffect } from "react";

import { addRework, updateRework } from "../providers/provider";


function ReworkForm({ customers, addresses, onReworkAdded, editedRework, onReworkUpdated, onEditFinished }) {

    const [jobNumber, setJobNumber] = useState('');
    const [scheduledAt, setScheduledAt] = useState('')
    const [customerId, setCustomerId] = useState('')
    const [addressId, setAddressId] = useState('')
    const [notes, setNotes] = useState('')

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
            notes: notes,
        }

        console.log(newRework)

        if (editedRework) {
            console.log('editedRework:', editedRework);
            const updatedRework = {
                jobNumber: jobNumber,
                scheduledAt: scheduledAt,
                customerId: customerId,
                addressId: addressId,
                notes: notes,
            }
            updateRework(editedRework.id, updatedRework)
                .then(data => {
                    onReworkUpdated(data)
                    onEditFinished();
                })
                .catch((err) => console.error(err))
        } else {
            addRework(newRework)
                .then(data => {
                    onReworkAdded(data);
                    setJobNumber('');
                    setCustomerId('');
                    setAddressId('');
                    setScheduledAt('');
                    setNotes('');

                })
                .catch((err) => console.error(err))
        };
    }
    useEffect(() => {
        if (editedRework) {
            setJobNumber(editedRework.jobNumber)
            setAddressId(editedRework.addressId)
            setCustomerId(editedRework.customerId)
            setScheduledAt(editedRework.scheduledAt)
            setNotes(editedRework.notes)
        } else {
            setJobNumber('');
            setCustomerId('');
            setAddressId('');
            setScheduledAt('');
            setNotes('');
        }
    }, [editedRework])

    const handleChange = (e) => {
        setJobNumber(e.target.value)
    }

    const handleDateChange = (e) => {
        setScheduledAt(e.target.value)
    }

    const handleNotesChange = (e) => {
        setNotes(e.target.value)
    }

    // const handleCustomerEdit = (id) => {
    //     setEditCustomerId(id);
    //     const customerToEdit = customers.find(customer => customer.id === id);
    //     setEditCustomerName(customerToEdit.name);
    //     setEditCustomerAddressId(customerToEdit.addressId ?? '');
    // }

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
            <label htmlFor="notes">Notes: <input type="text" id="notes" value={notes} onChange={handleNotesChange} required /></label>

            <button type="button" onClick={onEditFinished}>Cancel</button>
            <button type="submit">Submit</button>
        </form>
    )

}

export default ReworkForm;

