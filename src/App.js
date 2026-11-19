import { useState, useEffect } from 'react';
import {
  HashRouter as Router,
  Switch,
  Route,
  Link
} from 'react-router-dom';

import { getCustomers, getAddresses, getReworks, deleteCustomer, updateCustomer } from './providers/provider';

import ReworksTable from './components/ReworksTable';
import ReworkForm from './components/ReworkForm';
import { CustomerForm } from './components/CustomerForm';
import { AddressForm } from './components/AddressForm';

import './App.css';

function App() {
  const [customers, setCustomers] = useState([])
  const [addresses, setAddresses] = useState([])
  const [reworks, setReworks] = useState([])
  const [editCustomerId, setEditCustomerId] = useState(null)
  const [editCustomerName, setEditCustomerName] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    getCustomers()
      .then(data => setCustomers(data))
      .catch(() => setError("Failed to load data"))
  }, [])

  useEffect(() => {
    getAddresses()
      .then(data => setAddresses(data))
      .catch(() => setError("Failed to load data"))
  }, [])

  useEffect(() => {
    getReworks()
      .then(data => setReworks(data))
      .catch(() => setError("Failed to load data"))
  }, [])

  const handleReworkAdded = (newRework) => {
    setReworks([...reworks, newRework])
  }

  const handleCustomerAdded = (newCustomer) => {
    setCustomers([...customers, newCustomer])
  }

  const handleAddressAdded = (newAddress) => {
    setAddresses([...addresses, newAddress])
  }

  const handleCustomerDelete = (id) => {
    const hasRework = reworks.some((rework) => rework.customerId === id)
    if (hasRework) {
      alert("Cannot delete a customer assigned to reworks.");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this customer?")) {
      return
    }
    deleteCustomer(id)
      .then(() => {

        alert("Customer deleted.")
        setCustomers(customers.filter(customer => customer.id !== id))
      })
      .catch(() => setError("Failed to delete customer"))
  }

  const handleCustomerEdit = (id) => {
    setEditCustomerId(id)
    const customerToEdit = customers.find(customer => customer.id === id)
    setEditCustomerName(customerToEdit.name)
  }

  const handleCustomerSave = (id) => {
    if (editCustomerName.trim() === '') {
      alert('Customer name is required');
      return;
    }
    updateCustomer(id, { name: editCustomerName.trim() })
      .then(data => {
        setCustomers(customers.map(customer => customer.id === data.id ? data : customer));
        setEditCustomerId(null)
      })
      .catch(err => console.error(err));
  }


  return (
    <Router>
      <nav>
        <ul>
          <li> Go to <Link to="/customers">Customers</Link></li>
          <li> Go to <Link to="/addresses">Addresses</Link></li>
          <li> Go to <Link to="/">Reworks</Link></li>
        </ul>
      </nav>
      <Switch>
        <Route exact path="/">
          <main className='App'>
            {!error && <ReworksTable reworks={reworks} customers={customers} addresses={addresses} />}
            {error && <p>{error} </p>}
            <ReworkForm customers={customers} addresses={addresses} onReworkAdded={handleReworkAdded} />
          </main>
        </Route>
        <Route exact path="/customers">
          <h2>Customers</h2>
          <CustomerForm onCustomerAdded={handleCustomerAdded} />
          <ul>
            {customers.map(customer => <li key={customer.id}>{editCustomerId === customer.id ?
              <input type="text" value={editCustomerName} onChange={e => setEditCustomerName(e.target.value)} /> : customer.name}
              {editCustomerId === customer.id && <button type='button' onClick={() => setEditCustomerId(null)}>Cancel</button>}
              {editCustomerId === customer.id && <button type='button' onClick={() => handleCustomerSave(customer.id)}>Save</button>}
              <button type="button" onClick={() => handleCustomerDelete(customer.id)}>Delete</button>
              <button type="button" onClick={() => handleCustomerEdit(customer.id)}>Edit</button>
            </li>)}
          </ul>
        </Route>
        <Route exact path="/addresses">
          <h2>Addresses</h2>
          <AddressForm onAddressAdded={handleAddressAdded} />

          <ul>
            {addresses.map(address => <li key={address.id}>{address.streetAddress} {address.suburb} {address.state} {address.postcode}</li>)}
          </ul>
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
