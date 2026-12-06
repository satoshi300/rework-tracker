import React from "react"
import { deleteRework, updateRework } from "../providers/provider";

import '../styles/ReworksTable.css'


function ReworksTable({ reworks, customers, addresses, onEdit, onDelete }) {

    return (
        <section className="reworks-table">
            <table className="reworks-table__table">
                <thead>
                    <tr>
                        <th>Job number</th>
                        <th>Customer</th>
                        <th>Address</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                        <th>Payment</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {reworks.map(item => {
                        const customer = customers.find(customer => String(customer.id) === String(item.customerId))

                        const address = addresses.find(address => address.id === item.addressId)
                        const dateNormalization = item.scheduledAt && new Date(item.scheduledAt).toLocaleString('en-AU', {
                            timeZone: 'Australia/Brisbane'
                        })

                        console.log(dateNormalization, item.scheduledAt)
                        const handleSave = (event, id) => {
                            const time = event.target.previousElementSibling.previousElementSibling.value;
                            const price = event.target.previousElementSibling.value
                            updateRework(id, {
                                time: time,
                                price: price,
                            })

                            console.log(time)
                        }

                        return (
                            <tr key={item.id}>
                                <td className="reworks-table__job-number reworks-table__actions">{item?.jobNumber}</td>
                                <td>{customer?.name}</td>
                                <td>{address?.streetAddress} {address?.suburb} {address?.state} {address?.postcode}</td>
                                <td>{item?.notes} </td>
                                <td>{item?.status} </td>
                                <td>{dateNormalization}</td>
                                < td >
                                    <button className="reworks-table__button" type="button" onClick={() => onEdit(item)}>Edit</button>
                                    <button className="reworks-table__button reworks-table__button--delete" type="button" onClick={() => deleteRework(item.id)}>Delete</button>
                                </td>
                                <td>Time: <input className="reworks-table__input" defaultValue={item.time ?? 0} /> Price: <input className="reworks-table__input" defaultValue={item.price ?? 55} />
                                    <button className="reworks-table__button" type="button" onClick={(event) => handleSave(event, item.id)}>Save</button></td>
                                <td>$ {item.time * item.price}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table >
        </section >
    );
}

export default ReworksTable;
