import React, { useState } from "react";
import ReworksTable from "./ReworksTable";
import ReworkForm from "./ReworkForm";

export const ReworksPage = ({ customers, addresses, onReworkAdded, error, reworks, onReworkUpdated }) => {

    const [editedRework, setEditedRework] = useState(null)

    return (
        <main className='App'>
            {!error && <ReworksTable reworks={reworks} customers={customers} addresses={addresses} onEdit={setEditedRework} />}
            {error && <p>{error} </p>}
            <ReworkForm customers={customers} addresses={addresses} onReworkAdded={onReworkAdded} editedRework={editedRework} onReworkUpdated={onReworkUpdated}
onEditFinished={() => setEditedRework(null)} />
        </main>
    )
}