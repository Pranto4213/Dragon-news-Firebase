import React from 'react';
import SocalLogin from '../SocailLogin/SocalLogin';
import FindUs from '../findUs/FindUs';
import Qzone from '../Ozone/Qzone';

const Rightaside = () => {
    return (
        <div className='space-y-8'>
           
            <SocalLogin></SocalLogin>
            <FindUs></FindUs>
            <Qzone></Qzone>
        </div>
    );
};

export default Rightaside;