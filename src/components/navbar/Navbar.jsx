import React from 'react';
import dollerImg from '../../assets/Icon.png'
const Navbar = () => {
    return (
        <div className='navbar'>
            <div class="navbar bg-base-100 shadow-sm container mx-auto">
  <div class="flex-none ">
    <button class="btn btn-square btn-ghost">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block h-5 w-5 stroke-current"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
    </button>
  </div>
  <div class="flex-1">
    <a class="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div class="flex-none">
    <button class="flex justify-between items-center  gap-2 font-bold text-xl">
        0 Coins
      <img src={dollerImg} alt="" />
    </button>
  </div>
</div>
        </div>
    );
};

export default Navbar;