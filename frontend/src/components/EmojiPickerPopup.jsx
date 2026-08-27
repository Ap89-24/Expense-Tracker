import React, { useState } from 'react';
import EmojiPicker from "emoji-picker-react";
import {LuImage , LuX} from "react-icons/lu";

const EmojiPickerPopup = ({icon , onSelect}) => {
    const [isOpen , setIsOpen] = useState(false);
  return (
    <div className="flex flex-col md:flex-row items-start gap-5 mb-6">
      <div
      className="flex items-center gap-4 cursor-pointer"
      onClick={() => setIsOpen(true)}
      >
        <div className="w-12 h-12 flex items-center justify-center text-2xl bg-slate-800/80 text-[#ff6b35] border border-white/5 rounded-xl shadow-inner">
            {icon ? (
                <img src={icon} alt="Icon" className="w-12 h-12 object-contain" />
            ) : (
                <LuImage />
            )}
        </div>
        <p className="text-sm font-bold text-slate-300 hover:text-white transition-colors">{icon ? "Change Icon" : "Pick Icon"}</p>
      </div>

      {isOpen && (
        <div className="relative">
            <button
        className="w-7 h-7 flex items-center justify-center bg-slate-800 border border-white/10 text-slate-300 hover:text-white rounded-full absolute -top-2 -right-2 z-10 cursor-pointer shadow-md transition-colors"
        onClick={() => setIsOpen(false)}
        >
            <LuX size={14} />
            </button>

            <EmojiPicker
            open={isOpen}
            theme="dark"
            onEmojiClick={(emoji) => onSelect(emoji?.imageUrl || "")}
            />
            </div>

      )}
    </div>
  )
}

export default EmojiPickerPopup
