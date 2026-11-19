import React from "react";
import { AddressForm } from "./AddressForm";

export const AddressesPage = ({ addresses, handleAddressAdded }) => {
    return (
        <>
            <h2>Addresses</h2>
            <AddressForm onAddressAdded={handleAddressAdded} />
            <ul>
                {addresses.map(address => <li key={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</li>)}
            </ul>
        </>
    )
}