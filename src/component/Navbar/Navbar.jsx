import React from 'react';
// import { NavLink } from 'react-router';
import logo from '../../assets/logo.png'
import { format } from 'date-fns';

 const Navbar = () => {
//     const links =<>
//     <NavLink to={'/'}>Home</NavLink>
//     <NavLink to={'/'}>Resister</NavLink>
//     <NavLink to={'/'}>Login</NavLink>
//     </>
    return (
        <div className='flex justify-center items-center flex-col gap-3'>
            <img className='text-center' src={logo} alt="" />
            <p className='text-accent'>Journalism Without Fear or Favour</p>
           <p>{format(new Date(), 'EEEE, MMMM d , yyyy')}</p>

        </div>
    );
};

export default Navbar;