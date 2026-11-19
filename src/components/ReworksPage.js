import React from "react";
import ReworksTable from "./ReworksTable";
import ReworkForm from "./ReworkForm";

export const ReworksPage = ({customers,addresses,onReworkAdded,error,reworks}) => {
    return (
        <main className='App'>
            {!error && <ReworksTable reworks={reworks} customers={customers} addresses={addresses} />}
            {error && <p>{error} </p>}
            <ReworkForm customers={customers} addresses={addresses} onReworkAdded={onReworkAdded} />
        </main>
    )
}