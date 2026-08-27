import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/Inputs/Input.jsx';
import { validateEmail } from '../../utils/helper.js';
import axiosInstance from '../../utils/axiosInstance.js';
import { API_PATHS } from '../../utils/apiPaths.js';
import { UserContext } from '../../context/UserContext.jsx';

const Login = () => {
  const [email , setEmail] = useState("");
  const [password , setPassword] = useState("");
  const [error , setError] = useState(null);

  const {updateUser} = useContext(UserContext);

  const navigate = useNavigate();

  // Handle login form submit...

  const handleLogin = async (e) => {
     e.preventDefault();

     if(!validateEmail(email)){
      setError("Please enter a valid email address");
      return;
     }

     if(!password){
      setError("Please enter the password");
      return;
     }

     setError("");

     //Login API Call
     try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const {token , user} = response.data;

      if (token) {
        localStorage.setItem("token" , token);
        updateUser(user);
        navigate("/dashboard");
      }
     } catch (error) {
      if(error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
     }


    }
  

  return (
   <AuthLayout>
    <div className="flex h-[calc(100vh-80px)] items-center justify-center">
      <div className="w-full max-w-md p-6 md:p-8 card animate-item">
        <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703] mb-2 animate-item">
             Welcome Back
        </h3>
        <p className="text-sm text-slate-400 mb-6 font-medium animate-item">
          Please enter your details to log in
        </p>

        <form onSubmit={handleLogin}>
          <div className="animate-item">
            <Input
            value={email}
            onChange={({target}) => setEmail(target.value)}
            label="Email Address"
            placeholder="Aman@gmail.com"
            type="text"
            />
          </div>
          <div className="animate-item">
            <Input
            value={password}
            onChange={({target}) => setPassword(target.value)}
            label="Password"
            placeholder="Min 8 Character"
            type="password"
            />
          </div>

          {error && <p className="text-red-500 text-xs pb-2.5 animate-item">{error}</p>}

          <div className="animate-item">
            <button type="Submit" className="btn-primary mt-2">
              LOGIN
            </button>
          </div>

          <p className="text-[13px] text-slate-400 mt-4 text-center font-medium animate-item">
            Don't have an account?{" "}
            <Link className="font-bold text-[#ff6b35] hover:text-[#ffb703] underline transition-colors" to="/signup">
            SignUp
            </Link>
          </p>
        </form>
      </div>
    </div>
    </AuthLayout>
  )
}

export default Login
