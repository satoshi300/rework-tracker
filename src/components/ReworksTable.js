import React from "react"
import { updateRework } from "../providers/provider";

import '../styles/ReworksTable.css'


function ReworksTable({ reworks, customers, addresses, onEdit, onDelete, onPaymentSaved }) {

    let reworkTotalPrice = 0;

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
                                .then(() => onPaymentSaved())
                                .catch((err) => console.error(err))

                        }

                        const totalPrice = item.time * item.price;

                        if (totalPrice > 0) {
                            reworkTotalPrice += totalPrice;
                        }


                        return (
                            <tr className="reworks-table__row" key={item.id}>
                                <td style={{ "backgroundColor": totalPrice > 0 ? "green" : "red" }} className="reworks-table__job-number">
                                    <span className="reworks-table__label">Job number: </span>
                                    {item?.jobNumber}
                                </td>
                                <td >
                                    <span className="reworks-table__label">Customer name: </span>
                                    {customer?.name}
                                </td>
                                <td>   <span className="reworks-table__label">Address: </span>{address?.streetAddress} {address?.suburb} {address?.state} {address?.postcode}
                                </td>
                                <td><span className="reworks-table__label">Notes: </span>
                                    {item?.notes}
                                </td>
                                <td><span className="reworks-table__label">Status: </span>
                                    {item?.status}
                                </td>
                                <td><span className="reworks-table__label">Date: </span>
                                    {dateNormalization}
                                </td>
                                < td className="reworks-table__actions">
                                    <button className="reworks-table__button" type="button" onClick={() => onEdit(item)}>Edit</button>
                                    <button className="reworks-table__button reworks-table__button--delete" type="button" onClick={() => onDelete(item.id)}>Delete</button>
                                </td>
                                <td>
                                    <div className="reworks-table__payment">
                                        Time: <input className="reworks-table__input" defaultValue={item.time ?? 0} /> Price: <input className="reworks-table__input" defaultValue={item.price ?? 55} />                                        <button className="reworks-table__button" type="button" onClick={(event) => handleSave(event, item.id)}>Save</button>
                                    </div>
                                </td>
                                <td><span className="reworks-table__label">Total: </span>$ {item.time * item.price}</td>
                            </tr>
                        );
                    })}
                </tbody>
                <tfoot className="reworks-table__tfoot"><tr><td colSpan={7}>$ {reworkTotalPrice}</td></tr></tfoot>
            </table >
        </section >
    );
}

export default ReworksTable;
