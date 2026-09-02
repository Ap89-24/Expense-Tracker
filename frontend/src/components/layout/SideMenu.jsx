import React, { useContext } from 'react'
import {SIDE_MENU_DATA} from "../../utils/data"
import { UserContext } from '../../context/UserContext'
import { useNavigate } from 'react-router-dom';
import CharAvatar from '../Cards/CharAvatar';
import ProductHuntBadge from '../common/ProductHuntBadge';

const SideMenu = ({activeMenu}) => {
  const {user , clearUser} = useContext(UserContext);
  const navigate = useNavigate();

  const handleClick = (route) => {
     if(route === "logout"){
      handleLogout();
      return;
     }
     navigate(route);
  }

  const handleLogout = () => {
     localStorage.clear();
     clearUser();
     navigate("/login");
  }
  // return <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 p-5 sticky top-[61px] z-20">
  //  <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
  //   {user?.profileImageUrl ? (
  //     <img
  //     src={user?.profileImageUrl || ""}
  //     alt="Profile Image"
  //     className="w-20 h-20 bg-slate-500 rounded-full"
  //     />
  //   ) : (
  //     <CharAvatar
  //     fullName={user?.fullName}
  //     width="w-20"
  //     height="h-20"
  //     style="text-xl"
  //     />
  //   )}

  //   <h5 className="text-gray-950 font-medium leading-6">
  //    {user?.fullName || ""}
  //   </h5>
  //  </div>

  //  {SIDE_MENU_DATA.map((item,index) => (
  //   <button
  //   key={`menu_${index}`}
  //   className={`w-full flex items-center gap-4 text-[15px] ${activeMenu === item.label ? "text-white bg-primary" : ""}  py-3 px-6 rounded-lg mb-3`}
  //   onClick={() => handleClick(item.path)}
  //   >
  //     <item.icon className="text-xl" />
  //     {item.label}
  //     </button>
  //  ))}
  // </div>

  return (
    <div className="w-full md:w-64 h-[calc(100vh-61px)] bg-white/[0.01] backdrop-blur-2xl border-r border-white/[0.05] p-5 sticky top-[61px] z-20 transition-all duration-300 ease-in-out shadow-lg">
      {/* Profile Section */}
      <div className="flex flex-col items-center justify-center gap-4 mt-5 mb-10">
        {user?.profileImageUrl ? (
          <img
            src={user?.profileImageUrl}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover border-[3px] border-[#ff6b35] shadow-lg shadow-[#ff6b35]/10"
          />
        ) : (
          <CharAvatar
            fullName={user?.fullName}
            width="w-20"
            height="h-20"
            style="text-2xl"
          />
        )}
         <h5 className="text-center text-xl font-bold tracking-wide bg-gradient-to-r from-[#ff6b35] to-[#ffb703] bg-clip-text text-transparent">
          {user?.fullName || "Your Name"}
         </h5>
      </div>
  
      {/* Menu Items */}
      <nav className="flex flex-col space-y-3">
        {SIDE_MENU_DATA.map((item, index) => {
          const isActive = activeMenu === item.label;
          return (
            <button
              key={`menu_${index}`}
              onClick={() => handleClick(item.path)}
              className={`flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-300 font-bold text-sm cursor-pointer border
                ${
                  isActive
                    ? "bg-gradient-to-r from-[#ff6b35]/15 to-[#ffb703]/5 border-[#ff6b35]/30 text-[#ff6b35] shadow-md shadow-[#ff6b35]/5"
                    : "text-slate-400 border-transparent hover:text-slate-100 hover:bg-white/5"
                }
              `}
            >
              <item.icon className="text-lg" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Product Hunt Badge */}
      <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center justify-center gap-2">
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Featured on</span>
        <ProductHuntBadge width={200} height={43} />
      </div>
    </div>
  );
  
  
  
 }

 export default SideMenu
