import React, { useState, useEffect } from "react";

import { getReworks, deleteRework } from '../providers/provider'
import ReworksTable from "./ReworksTable";
import ReworkForm from "./ReworkForm";
import { LoadOutlookComponent } from "./LoadOutlookCalendar";

import '../styles/ReworksPage.css'

export const ReworksPage = ({ customers, addresses, }) => {

    const [reworks, setReworks] = useState([])
    const [editedRework, setEditedRework] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [error, setError] = useState(null)

    const normalizeQuery = searchQuery.toLowerCase().trim()

    const loadReworks = () => {
        getReworks()
            .then(data => setReworks(data))
            .catch(() => setError("Failed to load data"))
    }

    useEffect(() => {
        loadReworks()
    }, [])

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

    const handleDeleteRework = (id) => {
        if (!window.confirm("Are you sure you want to delete this rework?")) {
            return;
        }
        return deleteRework(id)
            .then(() => {
                setReworks(reworks.filter(rework => rework.id !== id))
                return true;
            })
            .catch(() => {
                setError("Failed to delete rework.")
                return false;
            })
    }

    const handleDelete = async (id) => {
        const wasDeleted = await handleDeleteRework(id);
        if (wasDeleted === true && editedRework?.id === id) {
            setEditedRework(null)
        }
    }

    const handleReworkAdded = (newRework) => {
        setReworks([...reworks, newRework])
    }

    const handleReworkUpdated = (updatedRework) => {
        setReworks(reworks.map(rework => rework.id === updatedRework.id ? updatedRework : rework))
    }



    return (
        <main className='reworks-page'>
            <LoadOutlookComponent onImportFinished={loadReworks} />
            <h2>Search: </h2>
            <input className="reworks-page__search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            {!error && filteredReworks.length === 0 && <p>No reworks found.</p>}
            <h2>Reworks: </h2>

            {searchQuery.length > 0 ? null : <ReworkForm customers={customers} addresses={addresses} onReworkAdded={handleReworkAdded} editedRework={editedRework} onReworkUpdated={handleReworkUpdated}
                onEditFinished={() => setEditedRework(null)} />}
            {!error && <ReworksTable onPaymentSaved={loadReworks} reworks={filteredReworks} customers={customers} addresses={addresses} onEdit={setEditedRework} onDelete={handleDelete} />}
            {error && <p>{error} </p>}
        </main>
    )
}