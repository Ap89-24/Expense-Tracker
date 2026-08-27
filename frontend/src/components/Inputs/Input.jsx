import React, { useState } from 'react'
import {FaRegEye , FaRegEyeSlash} from 'react-icons/fa6'

const Input = ({value , onChange , label , placeholder , type}) => {
    const [showPassword , setShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    }
  return (
   <div>
    <label className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{label}</label>
    <div className="input-box">
        <input
        type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-slate-100"
        value={value}
        onChange={(e) => onChange(e)}
        />

        {type === 'password' && (
            <>
            {showPassword ? (
                <FaRegEye
                size={20}
                className="text-[#ff6b35] cursor-pointer"
                onClick={() => toggleShowPassword()}
                />
            ): (
                <FaRegEyeSlash
                size={20}
                className="text-slate-500 hover:text-slate-300 cursor-pointer"
                onClick={()=> toggleShowPassword()}
                />
            )
            }
            </>
        )} 
    </div>
   </div> 
  )
}

export default Input
