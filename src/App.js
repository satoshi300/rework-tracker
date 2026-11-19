import { useState, useEffect } from 'react';
import {
  HashRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';

import { getCustomers, getAddresses, getReworks, deleteCustomer, updateCustomer } from './providers/provider';
import { ReworksPage } from './components/ReworksPage';
import { CustomerPage } from './components/CustomerPage';

import { AddressesPage } from './components/AddressesPage';
import { Navigation } from './components/Navigation';
import { CustomerForm } from './components/CustomerForm';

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
      <Navigation />
      <Switch>
        <Route exact path="/">
          <ReworksPage reworks={reworks} error={error} customers={customers} addresses={addresses} onReworkAdded={handleReworkAdded} />
        </Route>
        <Route exact path="/customers">
          <CustomerPage
            customers={customers}
            handleCustomerAdded={handleCustomerAdded}
            editCustomerId={editCustomerId}
            editCustomerName={editCustomerName}
            setEditCustomerName={setEditCustomerName}
            setEditCustomerId={setEditCustomerId}
            handleCustomerSave={handleCustomerSave}
            handleCustomerDelete={handleCustomerDelete}
            handleCustomerEdit={handleCustomerEdit}
          />
        </Route>
        <Route exact path="/addresses">
          <AddressesPage handleAddressAdded={handleAddressAdded} addresses={addresses} />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
