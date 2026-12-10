import React from "react";
import { AddressForm } from "./AddressForm";
import '../styles/AddressesPage.css'

export const AddressesPage = ({ addresses, handleAddressAdded }) => {
    return (
        <main className="addresses-page">
            <h2>Addresses</h2>
            <AddressForm onAddressAdded={handleAddressAdded} />
            <ul className="addresses-page__list">
                {addresses.map(address => <li className="addresses-page__item" key={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</li>)}
            </ul>
        </main>
    )
}