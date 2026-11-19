import React from "react";
import { CustomerForm } from "./CustomerForm";

export const CustomerPage = ({ customers, handleCustomerAdded, editCustomerId, editCustomerName, setEditCustomerId, handleCustomerSave, handleCustomerDelete, handleCustomerEdit, setEditCustomerName }) => {
    
    return (
        <>
            <h2>Customers</h2>
            <CustomerForm onCustomerAdded={handleCustomerAdded} />
            <ul>
                {customers.map(customer => <li key={customer.id}>{editCustomerId === customer.id ?
                    <input type="text" value={editCustomerName} onChange={e => setEditCustomerName(e.target.value)} /> : customer.name}
                    {editCustomerId === customer.id && <button type='button' onClick={() => setEditCustomerId(null)}>Cancel</button>}
                    {editCustomerId === customer.id && <button type='button' onClick={() => handleCustomerSave(customer.id)}>Save</button>}
                    <button type="button" onClick={() => handleCustomerDelete(customer.id)}>Delete</button>
                    <button type="button" onClick={() => handleCustomerEdit(customer.id)}>Edit</button>
                </li>)}
            </ul>
        </>
    )
}