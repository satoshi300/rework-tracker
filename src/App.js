import { useState, useEffect } from 'react';

import './App.css';

function App() {
  const [customers, setCustomers] = useState([])
  const [addresses, setAddresses] = useState([])
  const [reworks, setReworks] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/customers')
      .then(resp => resp.json())
      .then(data => setCustomers(data))
  }, [])

  useEffect(() => {
    fetch('http://localhost:3000/addresses')
      .then(resp => resp.json())
      .then(data => setAddresses(data))
  }, [])
  useEffect(() => {
    fetch('http://localhost:3000/reworks')
      .then(resp => resp.json())
      .then(data => setReworks(data))
  }, [])

  const reworkCustomer = customers.find(customer => customer.id === reworks[0]?.customerId)
  const reworkAddress = addresses.find(address => address.id === reworks[0]?.addressId)

  return (
    <main className='App'>
      <h1>Rework Tracker</h1>
      <p> {reworkCustomer?.name}</p>
      <p> {reworkAddress?.streetAddress} {reworkAddress?.suburb} {reworkAddress?.state} {reworkAddress?.postcode}</p>
      <p> {reworks[0]?.jobNumber} {reworks[0]?.notes} {reworks[0]?.scheduledAt} {reworks[0]?.status}</p>
    </main>
  );
}

export default App;
