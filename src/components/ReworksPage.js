import React, { useState } from "react";
import ReworksTable from "./ReworksTable";
import ReworkForm from "./ReworkForm";

export const ReworksPage = ({ customers, addresses, onReworkAdded, error, reworks, onReworkUpdated, onReworkDelete }) => {

    const [editedRework, setEditedRework] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    const normalizeQuery = searchQuery.toLowerCase().trim()

    const filteredReworks = reworks.filter(rework => {
        const customer = customers.find(customer => String(customer.id) === String(rework.customerId)
        )
        const address = addresses.find(address => String(address.id) === String(rework.addressId))
        const fullAddress = `${address?.streetAddress ?? ''} ${address?.suburb ?? ''} ${address?.state ?? ''} ${address?.postcode ?? ''}`.toLowerCase();

        return (
            rework.jobNumber.toLowerCase().includes(normalizeQuery) ||
            customer?.name.toLowerCase().includes(normalizeQuery) ||
            fullAddress.includes(normalizeQuery))
    })

    const handleDelete = async (id) => {
        const wasDeleted = await onReworkDelete(id);
        if (wasDeleted === true && editedRework?.id === id) {
            setEditedRework(null)
        }
    }

    return (
        <main className='App'>
            <h2>Search: </h2>
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            {!error && filteredReworks.length === 0 && <p>No reworks found.</p>}
            <h2>Reworks: </h2>
            {!error && <ReworksTable reworks={filteredReworks} customers={customers} addresses={addresses} onEdit={setEditedRework} onDelete={handleDelete} />}
            {error && <p>{error} </p>}
            <ReworkForm customers={customers} addresses={addresses} onReworkAdded={onReworkAdded} editedRework={editedRework} onReworkUpdated={onReworkUpdated}
                onEditFinished={() => setEditedRework(null)} />
        </main>
    )
}