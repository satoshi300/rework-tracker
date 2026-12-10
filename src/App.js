import { useState, useEffect } from 'react';
import {
  HashRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';

import { getCustomers, getAddresses } from './providers/provider';
import { ReworksPage } from './components/ReworksPage';
import { CustomerPage } from './components/CustomerPage';

import { AddressesPage } from './components/AddressesPage';
import { Navigation } from './components/Navigation';

import './styles/App.css';
import { LoadOutlookComponent } from './components/LoadOutlookCalendar';

export const App = () => {
  const [customers, setCustomers] = useState([])
  const [addresses, setAddresses] = useState([])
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

  const handleAddressAdded = (newAddress) => {
    setAddresses([...addresses, newAddress])
  }

  return (
    <Router>
      <h1 className='app__title'>Rework Tracker</h1>
      <Navigation />
      <Switch>
        {/* <Route path='/download'>
          <LoadOutlookComponent />
        </Route> */}
        <Route exact path="/reworks">
          <ReworksPage customers={customers} addresses={addresses} />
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

