import { useState, useEffect } from 'react';

import ReworksTable from './components/ReworksTable';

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


  return (
    <main className='App'>
      <ReworksTable reworks={reworks} customers={customers} addresses={addresses} />
    </main>
  );
}

export default App;
