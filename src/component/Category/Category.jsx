
import React, { use } from 'react';
import { NavLink } from 'react-router';
import './category.css'
const categoryPromise = fetch('/categories.json')
.then(res => res.json())
const Category = () => {
    const categories =use(categoryPromise)
    return (
        <div>
            <h1 className='font-bold'>All categories{categories.length}</h1>
        
       <div className="grid grid-cols-1 mt-5 gap-2 ">
        {
        categories.map(category => <NavLink to={`/category/${category.id}`} className='bg-base-100 btn border-0 hover:bg-base-200' key={category.id}>{category.name}</NavLink>)
        }
        </div>
        </div>
    );
};

export default Category;