import React, { useState , useContext } from 'react'
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/Inputs/Input.jsx';
import { validateEmail } from '../../utils/helper.js';
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector.jsx';
import axiosInstance from '../../utils/axiosInstance.js';
import { API_PATHS } from '../../utils/apiPaths.js';
import { UserContext } from '../../context/UserContext.jsx';
import uploadImage from '../../utils/uploadImage.js';
import ProductHuntBadge from '../../components/common/ProductHuntBadge.jsx';

const SignUp = () => {
  const [profilePic , setProfilePic] = useState(null);
  const [fullName , setFullName] = useState("");
  const [email , setEmail] = useState("");
  const [password , setPassword] = useState("");

  const [error , setError] = useState(null);

  const {updateUser} = useContext(UserContext);
  const navigate = useNavigate();

  // Handle Sign Up form submit...
  
  const handleSignUp = async (e) => {
       e.preventDefault();

       let profileImageUrl = "";

       if (!fullName) {
        setError("Please enter your name");
        return;
       }

       if (!validateEmail(email)) {
        setError("Please enter a valid email address");
        return;
       }

       if (!password) {
        setError("Please enter a password");
        return;
       }

       setError("");

       //SignUp API Call...

       try {

           //Upload image if present...
           if (profilePic) {
            const imgUploadRes = await uploadImage(profilePic);
            profileImageUrl = imgUploadRes.imageUrl || "";
          }



        const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
          fullName,
          email,
          password,
          profileImageUrl,
        });

        const { token , user } = response.data;

        if (token) {
          localStorage.setItem("token" , token);
          updateUser(user);
          navigate("/dashboard");
        }
       } catch (error) {
        if (error.response?.data?.message) {
          setError(error.response.data.message);
        } else if (error.response) {
          setError(`Server error (${error.response.status}). Please try again.`);
        } else {
          setError("Something went wrong. Please try again.");
        }
       }
  }
  return (
   <AuthLayout>
    <div className="relative w-full max-w-lg mx-auto animate-item my-4">
      {/* Decorative Card Glow Backlight - adds colorful glowing aura behind the card on mobile */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#ff6b35]/20 to-[#ffb703]/20 rounded-2xl blur-3xl opacity-40 pointer-events-none -z-10 animate-pulse-slow" />
      
      {/* Premium Floating Badge */}
      <div className="absolute -top-3 -right-3 bg-gradient-to-r from-[#ff6b35] to-[#ffb703] text-black font-black text-[9px] px-2.5 py-1 rounded-full shadow-lg shadow-[#ff6b35]/30 uppercase tracking-widest animate-pulse z-20">
        Join Now
      </div>

      <div className="w-full card p-8 sm:p-10">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703] mb-1.5 animate-item">
              Create an Account
        </h3>
        <p className="text-sm text-slate-400 mb-6 font-medium animate-item">Join us today by entering your details below</p>

        <form onSubmit={handleSignUp}>
          <div className="animate-item flex justify-center mb-6">
            <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="animate-item">
              <Input
              value={fullName}
              onChange={({target}) => setFullName(target.value)}
              label="Full Name"
              placeholder="Aman"
              type="text"
              />
            </div>
     
            <div className="animate-item">
              <Input
              value={email}
              onChange={({target}) => setEmail(target.value)}
              label="Email Address"
              placeholder="Aman@gmail.com"
              type="text"
              />
            </div>
     
            <div className="col-span-1 sm:col-span-2 animate-item mt-1">
              <Input
              value={password}
              onChange={({target}) => setPassword(target.value)}
              label="Password"
              placeholder="Min 8 Characters"
              type="password"
              />
            </div>
          </div>

          {error && <p className="text-rose-500 text-xs font-semibold pt-3.5 animate-item">{error}</p>}
       
          <div className="animate-item mt-6">
            <button type="Submit" className="btn-primary">
             SIGN UP
            </button>
          </div>

          <p className="text-[13px] text-slate-400 mt-5 text-center font-medium animate-item">
            Already have an account?{" "}
            <Link className="font-bold text-[#ff6b35] hover:text-[#ffb703] underline transition-colors" to="/login">
            Login
            </Link>
          </p>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col items-center justify-center gap-2.5 animate-item">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Featured On Product Hunt
            </span>
            <ProductHuntBadge />
          </div>
        </form>
      </div>
    </div>
    </AuthLayout>
  )
}

export default SignUp;
