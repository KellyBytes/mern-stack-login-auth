import React from 'react';
import './Auth.css';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitCall = async (data) => {
    console.log(data);
    try {
      const res = await axios.post(
        'http://localhost:3001/api/auth/register',
        data
      );

      if (res.status === 201) {
        alert('Registration successful');
      }
    } catch (err) {
      console.log(err.message);
      alert(err.message);
    }
  };

  return (
    <div className="authContainer">
      <form onSubmit={handleSubmit(submitCall)} className="authForm">
        <h2 className="authTitle">Create an Account</h2>
        <div className="inputGroup">
          <label htmlFor="name" className="label">
            Full Name
          </label>
          <input
            {...register('name', {
              required: 'Name is required',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters',
              },
            })}
            type="text"
            id="name"
            className="input"
          />
          {errors.name && <div className="error">{errors.name.message}</div>}
        </div>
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
          <label htmlFor="mobile" className="label">
            Mobile
          </label>
          <input
            {...register('mobile', {
              required: 'Mobile number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Mobile number must be 10 digits',
              },
            })}
            type="text"
            id="mobile"
            className="input"
          />
          {errors.mobile && (
            <div className="error">{errors.mobile.message}</div>
          )}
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
          Register
        </button>
        <p className="toggleText">
          Already have an account?{' '}
          <Link to="/login" className="toggleLink">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
