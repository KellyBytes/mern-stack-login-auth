import React from 'react';
import './Auth.css';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitCall = async (data) => {
    console.log(data);
    try {
      const res = await axios.post(
        'http://localhost:3001/api/auth/login',
        data,
        { withCredentials: true }
      );

      if (res.status === 200) {
        alert('Login successful');
        navigate('/user-details');
      }
    } catch (err) {
      console.log(err.message);
      alert(err.message);
    }
  };

  return (
    <div className="authContainer">
      <form onSubmit={handleSubmit(submitCall)} className="authForm">
        <h2 className="authTitle">Login</h2>
        <div className="inputGroup">
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address',
              },
            })}
            type="text"
            id="email"
            className="input"
          />
          {errors.email && <div className="error">{errors.email.message}</div>}
        </div>

        <div className="inputGroup">
          <label htmlFor="password" className="label">
            Password
          </label>
          <input
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            type="text"
            id="password"
            className="input"
          />
          {errors.password && (
            <div className="error">{errors.password.message}</div>
          )}
        </div>
        <button type="submit" className="submitButton">
          Login
        </button>
        <p className="toggleText">
          Don't have an account?{' '}
          <Link to="/register" className="toggleLink">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
