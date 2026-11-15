import { useState, useEffect } from 'react';
import {
  HashRouter as Router,
  Switch,
  Route,
  Link
} from 'react-router-dom';

import { getCustomers, getAddresses, getReworks } from './providers/provider';

import ReworksTable from './components/ReworksTable';
import ReworkForm from './components/ReworkForm';

import './App.css';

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

        </Route>
        <Route exact path="/addresses">
          <h2>Addresses</h2>
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
