import React from "react"
import { deleteRework } from "../providers/provider";


function ReworksTable({ reworks, customers, addresses, onEdit, onDelete }) {


    return (
        <section >

            <table>
                <thead>
                    <tr>
                        <th>Job number</th>
                        <th>Customer</th>
                        <th>Address</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reworks.map(item => {
                        const customer = customers.find(customer => String(customer.id) === String(item.customerId))

                        const address = addresses.find(address => address.id === item.addressId)
                        return (
                            <tr key={item.id}>
                                <td>{item?.jobNumber}</td>
                                <td>{customer?.name}</td>
                                <td>{address?.streetAddress} {address?.suburb} {address?.state} {address?.postcode}</td>
                                <td>{item?.notes} </td>
                                <td>{item?.status} </td>
                                <td>{item?.scheduledAt}</td>
                                <td>
                                    <button type="button" onClick={() => onEdit(item)}>Edit</button>
                                    <button type="button" onClick={() => onDelete(item.id)}>Delete</button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </section >
    );
}

export default ReworksTable;
