import React from 'react';
import BannerImg from "../../../assets/banner-main.png"


const Banner = () => {
    return (
        <div className='min-h-[60vh] bg-linear-to-r from bg-purple-500 to-purple-300 '>
            
                <img className='mx-auto pt-20' src={BannerImg} alt="" />
                <h1 className='text-center text-4xl font-bold pt-10'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                <p className='text-center pt-7'>Beyond Boundaries Beyond Limits</p>
               <div className='pt-7 flex justify-center'>
                 <button className='btn bg-yellow-400 font-bold'>Claim Free Credit</button>
               </div>

            </div>

        
    );
};

export default Banner;