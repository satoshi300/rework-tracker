import React, { useState } from "react";
import ReworksTable from "./ReworksTable";
import ReworkForm from "./ReworkForm";

export const ReworksPage = ({ customers, addresses, onReworkAdded, error, reworks, onReworkUpdated }) => {

    const [editedRework, setEditedRework] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    const filteredReworks = reworks.filter(rework => {
        const customer = customers.find(customer => String(customer.id) === String(rework.customerId)
        )
        const address = addresses.find(address => String(address.id) === String(rework.addressId))
        const fullAddress = `${address?.streetAddress ?? ''} ${address?.suburb ?? ''} ${address?.state ?? ''} ${address?.postcode ?? ''}`.toLowerCase();

        return (
            rework.jobNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            fullAddress.includes(searchQuery.toLowerCase()))
    })
    // const filteredCustomers=customers.filter(customer=>customer.id.toLowerCase().find())

    return (
        <main className='App'>
            <h2>Search: </h2>
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            {!error && filteredReworks.length === 0 && <p>No reworks found.</p>}
            {/* <label htmlFor="searchBar">Customer name: <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></label> */}
            <h2>Reworks: </h2>
            {!error && <ReworksTable reworks={filteredReworks} customers={customers} addresses={addresses} onEdit={setEditedRework} />}
            {error && <p>{error} </p>}
            <ReworkForm customers={customers} addresses={addresses} onReworkAdded={onReworkAdded} editedRework={editedRework} onReworkUpdated={onReworkUpdated}
                onEditFinished={() => setEditedRework(null)} />
        </main>
    )
}