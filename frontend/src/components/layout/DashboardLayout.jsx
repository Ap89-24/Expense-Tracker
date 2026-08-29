import React, { useContext } from 'react'
import { UserContext } from '../../context/UserContext'
import Navbar from "./Navbar"
import SideMenu from "./SideMenu"
import AiAdvisorWidget from "../Dashboard/AiAdvisorWidget"
import Footer from "./Footer"

const DashboardLayout = ({children , activeMenu}) => {
    const { user } = useContext(UserContext)
  return (
   <div className="min-h-screen bg-[#0b090a] text-[#f8fafc] flex flex-col">
    <Navbar activeMenu={activeMenu} />

    {user && (
        <div className="flex flex-1 relative">
        <div className="hidden lg:block">
        <SideMenu activeMenu={activeMenu} />
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="grow px-6 py-6 md:px-8 max-w-7xl mx-auto w-full overflow-hidden">
            {children}
          </div>
          <Footer />
        </div>
        <AiAdvisorWidget />
        </div>
    )}

   </div>
  )
}

export default DashboardLayout
