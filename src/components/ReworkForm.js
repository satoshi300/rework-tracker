import React, { useState, useEffect } from "react";

import { addRework, updateRework } from "../providers/provider";
import '../styles/ReworkForm.css'


function ReworkForm({ customers, addresses, onReworkAdded, editedRework, onReworkUpdated, onEditFinished }) {

    const [jobNumber, setJobNumber] = useState('');
    const [scheduledAt, setScheduledAt] = useState('');
    const [customerId, setCustomerId] = useState('');
    const [addressId, setAddressId] = useState('');
    const [notes, setNotes] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        setError('')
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

        if (editedRework) {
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
                .catch(() => setError("Failed to update rework."))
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
                .catch(() => setError("Failed to add rework."))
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

    const handleCustomerChange = (e) => {
        setCustomerId(e.target.value)
        const customerFound = customers.find(customer => String(customer.id) === e.target.value)
        setAddressId(customerFound?.addressId ?? '')
    }


    return (
        <form className="rework-form" onSubmit={handleSubmit}>
            <label className="rework-form__field" htmlFor="jobNumber">Job number: <input className="rework-form__input" type="text" id="jobNumber" value={jobNumber} onChange={handleChange} required /></label>
            <label className="rework-form__field" htmlFor="date">Date: <input className="rework-form__input" type="datetime-local" id="date" value={scheduledAt} onChange={handleDateChange} required /></label>

            <label className="rework-form__field" htmlFor="customerId">Customer:
                <select className="rework-form__input" name="customers" id="customerId" value={customerId} onChange={handleCustomerChange} required>
                    <option value="">Select a customer</option>
                    {customers.map(customer => <option key={customer.id} value={customer.id} >{customer.name}</option>)}
                </select>
            </label>
            <label className="rework-form__field" htmlFor="addressId">Address:
                <select className="rework-form__input" name="addresses" id="addressId" value={addressId} onChange={e => setAddressId(e.target.value)} required>
                    <option value="">Select an address</option>
                    {addresses.map(address => <option key={address.id} value={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</option>)}
                </select>
            </label>
            <label className="rework-form__field" htmlFor="notes">Notes: <input className="rework-form__input" type="text" id="notes" value={notes} onChange={handleNotesChange} required /></label>
            <div className="rework-form__actions">
                {editedRework && <button className="rework-form__button" type="button" onClick={onEditFinished}>Cancel</button>}
                <button className="rework-form__button" type="submit">Submit</button>
                {error && <p>{error}</p>}
            </div>

        </form>
    )
}

export default ReworkForm;

