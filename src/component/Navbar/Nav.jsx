import React from 'react';
import { Link, NavLink } from 'react-router';
import user from '../../assets/user.png'
const Nav = () => {
    const links =<>
    <NavLink to={'/'}>Home</NavLink>
    <NavLink to={'/about'}>About</NavLink>
    <NavLink to={'/career'}>Career</NavLink>
    </>
    return (
        <div className='flex justify-between '>
            <div className=""></div>
            <div className="flex gap-3 ">{links}</div>
            <div className="flex  gap-2">
                <img src={user} alt="" />
               <Link to={'/auth/login'} className='btn btn-primary p-3'> Login</Link>
                </div>
        </div>
    );
};

export default Nav;