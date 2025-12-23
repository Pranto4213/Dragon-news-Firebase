import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Resister = () => {


  const {createUser, setUser}= use(AuthContext)

    const handleResister=(e)=>{
      e.preventDefault()
        console.log(e.target);
        const form = e.target;
        const name =form.name.value;
        const email=form.email.value;
        const password=form.password.value;
        const photo=form.photo.value;
        console.log(name, photo, email, password)
        createUser(email, password)
        .then(result =>{
          const user = result.user;
          setUser(user)
          console.log(user)
        })
        .catch((error)=>{
          console.log(error)
        })
    }

    return (
             <div>
            <h1 className='text-center font-bold text-2xl'>Login Now</h1>


    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleResister} className="fieldset">


          <label className="label">Name</label>
          <input name='name' type="text" className="input" placeholder="Name" />


          <label className="label">Photo URL</label>
          <input name='photo' type="text" className="input" placeholder="Photo URL" />

        
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />



          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-neutral mt-4">Resister</button>
        </form>
          <p className='text-center font-semibold pt-5'>Tomar account thaikle  ? <Link className='text-blue-600' to={'/auth/login'}>Login</Link> koro</p>

      </div>
    </div>
  </div>
    );
};

export default Resister;