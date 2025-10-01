import { useState } from 'react';
import './Card.css';
import SearchForm from './SearchForm';
import Card from './Card';
import CardList from './CardList';
import axios from "axios";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUserData = async (username) => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      setUser(response.data);
    } catch (err) {
      setError("USER NOT FOUND");
      setUser(null);
    }
    setLoading(false);
  }

  return (
    <>
      <SearchForm onSearch={fetchUserData} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {user && <Card profile={user} />}
      <h2>GitHub Users List</h2>
      <CardList />
    </>
  )
}

export default App;
