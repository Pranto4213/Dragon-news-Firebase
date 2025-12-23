import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div>
            <h1 className='text-center font-bold text-2xl'>Login Now</h1>


    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
          <p className='text-center font-semibold pt-5'>Tomar account na thaikle khule asho ? <Link className='text-red-600' to={'/auth/register'}>Resister</Link></p>

      </div>
    </div>
  </div>

    );
};

export default Login;