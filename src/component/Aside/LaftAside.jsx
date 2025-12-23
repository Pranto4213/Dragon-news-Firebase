import React, { Suspense } from 'react';
import Category from '../Category/Category';

const LaftAside = () => {
    return (
        <div>
            <h1>this is LaftAside</h1>
            <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
            <Category></Category>
            </Suspense>
        </div>
    );
};

export default LaftAside;<h1>this is LaftAside</h1>