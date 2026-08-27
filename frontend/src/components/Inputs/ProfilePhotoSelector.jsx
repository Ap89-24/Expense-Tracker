import React, { useRef, useState } from 'react';
import {LuUser , LuUpload , LuTrash} from 'react-icons/lu';

const ProfilePhotoSelector = ({image , setImage}) => {
    const inputRef = useRef(null);
    const [previewUrl , setPreviewUrl] = useState(null);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            //Update the image state
            setImage(file);

            // Generate preview URL from the file 
            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    };

    const handleRemoveImage = () => {
        setImage(null);
        setPreviewUrl(null);
    };

    const onChooseFile = () => {
        inputRef.current.click();
    };


  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="w-20 h-20 flex items-center justify-center bg-slate-800 border border-white/5 rounded-full relative">
        <LuUser className="text-4xl text-slate-300" />

        <button
        type="button"
        className="w-8 h-8 flex items-center justify-center bg-gradient-to-r from-[#ff6b35] to-[#ffb703] text-[#0b090a] rounded-full absolute -bottom-1 -right-1 cursor-pointer shadow-md shadow-[#ff6b35]/10"
        onClick={onChooseFile}
        >
         <LuUpload size={14}/>   
        </button>
        </div>
      ) : (
        <div className="relative">
        <img
        src={previewUrl}
        alt="profile photo"
        className="w-20 h-20 rounded-full object-cover border-2 border-[#ff6b35]"
        />
        <button
        type="button"
        className="w-8 h-8 flex items-center justify-center bg-rose-500 hover:bg-rose-600 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer transition-colors shadow-md"
        onClick={handleRemoveImage}
        >
        <LuTrash size={14} />
        </button>
        </div>
      )}
    </div>
  )
}

export default ProfilePhotoSelector
