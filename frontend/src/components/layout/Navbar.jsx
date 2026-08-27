// import React, { useState } from 'react'
// import {HiOutlineMenu , HiOutlineX} from "react-icons/hi"
// import SideMenu from './SideMenu';

// const Navbar = ({activeMenu}) => {
//   const [openSideMenu , setOpenSideMenu] = useState(false);
//   return (
//     <div className="flex gap-5 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30">
//       <button
//       className="block lg:hidden text-black"
//       onClick={() => {
//         setOpenSideMenu(!openSideMenu);
//       }}
//       >
//       {openSideMenu ? (
//         <HiOutlineX className="text-3xl" />
//       ) : (
//         <HiOutlineMenu className="text-3xl" />
//       )}
//       </button>

//       <h2 className="text-2xl font-bold text-black">Expense Tracker</h2>

//       {openSideMenu && (
//         <div className="fixed top-[61px] -ml-4 bg-white">
//         <SideMenu activeMenu={activeMenu} />
//         </div>
//       )}
//     </div>
//   )
// }

// export default Navbar


import React, { useState } from 'react';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import SideMenu from './SideMenu';

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <nav className="flex items-center justify-between bg-[#0b090a]/70 backdrop-blur-md border-b border-white/5 px-6 py-4 sticky top-0 z-30 shadow-lg shadow-black/10 transition-all duration-300">
      
      {/* Left: Mobile menu toggle */}
      <button
        className="block lg:hidden text-slate-300 hover:text-white focus:outline-none cursor-pointer"
        onClick={() => setOpenSideMenu(!openSideMenu)}
      >
        {openSideMenu ? (
          <HiOutlineX className="text-3xl transition-transform duration-200 text-[#ff6b35]" />
        ) : (
          <HiOutlineMenu className="text-3xl transition-transform duration-200 text-[#ff6b35]" />
        )}
      </button>

      {/* Center: App name */}
      <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703] tracking-tight hover:scale-102 transition-all duration-300 ease-in-out">
        Expense Tracker
     </h2>

      {/* Right: Placeholder for actions */}
      <div className="hidden lg:block"></div>

      {/* Mobile Side Menu */}
      {openSideMenu && (
        <div className="fixed top-[61px] left-0 w-64 h-[calc(100vh-61px)] bg-[#0b090a]/95 backdrop-blur-2xl shadow-2xl transition-all duration-300 z-40 border-r border-white/[0.05]">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
