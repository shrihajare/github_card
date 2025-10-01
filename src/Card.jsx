import React from 'react';

export default function Card({ profile }) {
  return (
    <div className='Profile-details'>
      <img src={profile.avatar_url} alt={profile.login} />
      <div className='Profile-data'>
        <h3>UserName: {profile.login}</h3>
        <h3>ID: {profile.id}</h3>
        <a href={profile.html_url} target='_blank' rel="noreferrer">See details</a>
      </div>
    </div>
  );
}
