import React from 'react';
import Navbar from '../component/Navbar/Navbar';
import { Outlet } from 'react-router';
import Letest from '../component/Letest/Letest';
import Nav from '../component/Navbar/Nav';
import LaftAside from '../component/Aside/LaftAside';
import Rightaside from '../component/Aside/Rightaside';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <section className='w-11/12 mx-auto my-3 sticky top-0 h-fit'>
                <Letest></Letest>
            </section>
            <section  className='w-11/12 mx-auto my-3'>
                <Nav></Nav>
            </section>
          <main className='w-11/12 mx-auto grid grid-cols-12'>
              <section className='col-span-3 sticky top-0 h-fit'>
                <LaftAside></LaftAside>
            </section>
<section className='col-span-6'>
            <Outlet></Outlet>
</section>
            <section className='col-span-3'><Rightaside></Rightaside></section>
        </main>
      
        </div>
    );
};

export default Root;