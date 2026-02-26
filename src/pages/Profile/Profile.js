import React, { useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  const saveProfile = (e) => {
    e.preventDefault();
    // In a real app, you'd send this details to your backend / Firestore
    alert('Profile saved: ' + name + ', ' + address);
  };

  return (
    <div className="profile-container">
      <h2>Build Your Profile</h2>
      <form onSubmit={saveProfile} className="form">
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          Address
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </label>
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default Profile;
