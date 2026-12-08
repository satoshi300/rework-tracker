import React, { useState, useEffect } from "react";
import { CustomerForm } from "./CustomerForm";
import { updateCustomer, getReworks, getCustomers, deleteCustomer, getAddresses } from "../providers/provider";
import '../styles/CustomerPage.css'


export const CustomerPage = () => {

    const [editCustomerId, setEditCustomerId] = useState(null);
    const [editCustomerName, setEditCustomerName] = useState('');
    const [reworks, setReworks] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [addresses, setAddresses] = useState([]);
    const [editCustomerAddressId, setEditCustomerAddressId] = useState('');
    const [areReworksLoaded, setAreReworksLoaded] = useState(false);
    const [error, setError] = useState('')

    const loadCustomers = () => {
        getCustomers()
            .then(data => {
                setCustomers(data);
            })
            .catch(() => setError("Failed to load customers."));
    }

    useEffect(() => {
        getAddresses()
            .then(data => {
                setAddresses(data);
            })
            .catch(() => setError("Failed to load addresses"));
    }, [])

    useEffect(() => {
        getReworks()
            .then(data => {
                setReworks(data);
                setAreReworksLoaded(true);
            })
            .catch(() => setError("Failed to load data"));
    }, [])

    useEffect(() => {
        loadCustomers();
    }, [])

    const handleCustomerEdit = (id) => {
        setEditCustomerId(id);
        const customerToEdit = customers.find(customer => customer.id === id);
        setEditCustomerName(customerToEdit.name);
        setEditCustomerAddressId(customerToEdit.addressId ?? '');
    }

    const handleCustomerSave = (id) => {
        if (editCustomerName.trim() === '') {
            alert('Customer name is required');
            return;
        }
        updateCustomer(id, { name: editCustomerName.trim(), addressId: editCustomerAddressId })
            .then(() => {
                setEditCustomerId(null);
                loadCustomers();
            })
            .catch(() => setError("Failed to update customer."));
    }

    const handleCustomerDelete = (id) => {
        if (!areReworksLoaded) {
            alert("Cannot delete customer: reworks have not been loaded.");
            return;
        }
        const hasRework = reworks.some(rework => String(rework.customerId) === String(id)
        );
        if (hasRework) {
            alert("Cannot delete a customer assigned to reworks.");
            return;
        }
        if (!window.confirm("Are you sure you want to delete this customer?")) {
            return;
        }
        deleteCustomer(id)
            .then(() => {
                alert("Customer deleted.");
                loadCustomers();
            })
            .catch(() => setError("Failed to delete customer."));
    }

    const handleAddressIdChange = (e) => {
        setEditCustomerAddressId(e.target.value)
    }


    return (
        <main className="customers-page">
            <h2>Customers</h2>
            {error && <p>{error}</p>}
            <CustomerForm loadCustomers={loadCustomers} />
            <ul className="customers-page__list">
                {customers.map(customer => <li 
                className={`customers-page__item${editCustomerId === customer.id
                        ? ' customers-page__item--editing'
                        : ''
                    }`} key={customer.id}>
                    <div className="customers-page__details">
                        {editCustomerId === customer.id ?
                            <>
                                <input className="customers-page__input" type="text" value={editCustomerName} onChange={e => setEditCustomerName(e.target.value)} />
                                <select className="customers-page__input" value={editCustomerAddressId} onChange={handleAddressIdChange}>
                                    <option value="">Select address</option>
                                    {addresses.map(address => <option key={address.id} value={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</option>)}
                                </select>
                            </>
                            : customer.name}
                    </div>
                    <div className="customers-page__actions">
                        {editCustomerId === customer.id && <button className="customers-page__button" type='button' onClick={() => setEditCustomerId(null)}>Cancel</button>}
                        {editCustomerId === customer.id && <button className="customers-page__button" type='button' onClick={() => handleCustomerSave(customer.id)}>Save</button>}

                        <button className="customers-page__button" type="button" onClick={() => handleCustomerEdit(customer.id)}>Edit</button>
                        <button className="customers-page__button customers-page__button--delete" type="button" onClick={() => handleCustomerDelete(customer.id)}>Delete</button>
                    </div>
                </li>)}
            </ul>
        </main >
    )
}