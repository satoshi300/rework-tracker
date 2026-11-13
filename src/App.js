import { useState, useEffect } from 'react';

import ReworksTable from './components/ReworksTable';
import ReworkForm from './components/ReworkForm';

import './App.css';

function App() {
  const [customers, setCustomers] = useState([])
  const [addresses, setAddresses] = useState([])
  const [reworks, setReworks] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:3000/customers')
      .then(resp => resp.json())
      .then(data => setCustomers(data))
      .catch((err) => setError("Failed to load data"))
  }, [])

  useEffect(() => {
    fetch('http://localhost:3000/addresses')
      .then(resp => resp.json())
      .then(data => setAddresses(data))
      .catch((err) => setError("Failed to load data"))
  }, [])
  useEffect(() => {
    fetch('http://localhost:3000/reworks')
      .then(resp => resp.json())
      .then(data => setReworks(data))
      .catch((err) => setError("Failed to load data"))
  }, [])

  const handleReworkAdded = (newRework) => {
    setReworks([...reworks, newRework])
  }

  return (
    <main className='App'>
      {error && <p>{error} </p>}
      {!error && <ReworksTable reworks={reworks} customers={customers} addresses={addresses} />}
      <ReworkForm customers={customers} addresses={addresses} onReworkAdded={handleReworkAdded} />

    </main>
  );
}

export default App;
