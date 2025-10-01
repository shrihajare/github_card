import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function CardList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://api.github.com/users')
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading user list...</p>;
  }

  return (
    <div className="user-list">
      {users.map((profile) => (
        <div className='Profile-details' key={profile.id}>
          <img src={profile.avatar_url} alt={profile.login} />
          <div className='Profile-data'>
            <h3>{profile.login}</h3>
            <h4>ID: {profile.id}</h4>

            <a href={profile.html_url} target='_blank' rel="noreferrer">See details</a>
          </div>
        </div>
      ))}
    </div>
  );
}
