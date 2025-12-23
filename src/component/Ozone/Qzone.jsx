import React from 'react';
import swimmingImage from '../../assets/swimming.png'
import classicImage from '../../assets/class.png'
import playImage from '../../assets/playground.png'
const Qzone = () => {
    return (
        <div className='bg-base-200'>
            <h1 className='font-bold mb-5'>QZone</h1>

            <div className="grid grid-cols-1 gap-4 space-y-5">
                <img src={swimmingImage} alt="" />
                <img src={classicImage} alt="" />
                <img src={playImage} alt="" />
            </div>
        </div>
    );
};

export default Qzone;