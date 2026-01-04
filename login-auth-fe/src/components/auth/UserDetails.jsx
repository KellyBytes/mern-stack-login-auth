import React from 'react';
import './Auth.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserDetails = () => {
  const [user, setUser] = useState('');
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        'http://localhost:3001/api/auth/logout',
        {},
        {
          withCredentials: true,
        }
      );
      navigate('/login');
    } catch (err) {
      console.log('Logout failed:', err.message);
      alert('Logout failed. Please try again.');
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchUser = async () => {
      try {
        const res = await axios.get(
          'http://localhost:3001/api/auth/user-details',
          { withCredentials: true }
        );
        setUser(res.data);
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchUser();

    return () => controller.abort();
  }, []);

  return (
    <div className="authContainer">
      <div className="authForm">
        <h2 className="authTitle">User Details</h2>
        {user && (
          <>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Mobile:</strong> {user.mobile}
            </p>
          </>
        )}
        <button onClick={handleLogout} className="submitButton">
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserDetails;
