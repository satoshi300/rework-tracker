import { useState, useEffect } from 'react';
import {
  HashRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';

import { getCustomers, getAddresses, getReworks, deleteRework } from './providers/provider';
import { ReworksPage } from './components/ReworksPage';
import { CustomerPage } from './components/CustomerPage';

import { AddressesPage } from './components/AddressesPage';
import { Navigation } from './components/Navigation';

import './App.css';
import LoadOutlookComponent from './components/LoadOutlookCalendar';

function App() {
  const [customers, setCustomers] = useState([])
  const [addresses, setAddresses] = useState([])
  const [reworks, setReworks] = useState([])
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

  const handleAddressAdded = (newAddress) => {
    setAddresses([...addresses, newAddress])
  }

  const handleReworkUpdated = (updatedRework) => {
    setReworks(reworks.map(rework => rework.id === updatedRework.id ? updatedRework : rework))
  }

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

  return (
    <Router>
      <h1>Rework Tracker</h1>
      <Navigation />
      <Switch>
        <Route path='/download'>
          <LoadOutlookComponent />
        </Route>
        <Route exact path="/">
          <ReworksPage reworks={reworks} error={error} customers={customers} addresses={addresses} onReworkAdded={handleReworkAdded} onReworkUpdated={handleReworkUpdated} onReworkDelete={handleDeleteRework} />
        </Route>
        <Route exact path="/customers">
          <CustomerPage
            customers={customers}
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
