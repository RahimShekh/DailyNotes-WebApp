import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

function PasswordInput({value,onChange,placeholder}) {
    const[isShowPassword,setShowPassword] = useState(false);

    const toggleShowPassword = () =>{
        setShowPassword(!isShowPassword);
    }
  return (
    <div className='flex items-center relative'>
        <input value={value}
        onChange={onChange}
        type={isShowPassword ? "text" : "password"}
        placeholder={placeholder || "Password"}
       className='w-full text-sm py-3 px-3 mt-7 border-[1.5px] rounded-md'
        />
        { isShowPassword ? (
            <FaEye className='text-slate-400 cursor-pointer absolute right-3 top-13 -translate-y-1/2 '
            size={22}
            onClick={()=>toggleShowPassword()}
            />

            ) : (
                
                <FaEyeSlash className='text-slate-400 cursor-pointer absolute right-3 top-13 -translate-y-1/2' 
                size={22} 
                onClick={()=> toggleShowPassword()}/>
        )}
    </div>
  )
}

export default PasswordInput