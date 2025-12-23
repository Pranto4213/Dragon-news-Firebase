import React from 'react';
import Nav from '../Navbar/Nav';
import { Outlet } from 'react-router';

const AuthLayoet = () => {
    return (
        <div className='bg-base-200 min-h-screen'>
          
          <header className='w-11/12 mx-auto p-5 '>
            <Nav></Nav>
            </header>
            <main className='w-11/12 mx-auto mt-5 '>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default AuthLayoet;
