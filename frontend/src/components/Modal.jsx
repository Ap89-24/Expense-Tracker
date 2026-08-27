import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Modal = ({children , isOpen , onClose , title}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    } else {
      const overlay = overlayRef.current;
      const content = contentRef.current;
      if (overlay && content) {
        const tl = gsap.timeline({
          onComplete: () => setShouldRender(false)
        });
        tl.to(content, { scale: 0.95, y: 15, opacity: 0, duration: 0.25, ease: "power2.in" })
          .to(overlay, { opacity: 0, duration: 0.2 }, "-=0.15");
      } else {
        setShouldRender(false);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (shouldRender && isOpen) {
      const overlay = overlayRef.current;
      const content = contentRef.current;
      if (overlay && content) {
        // Reset styles for animation
        gsap.set(overlay, { opacity: 0 });
        gsap.set(content, { scale: 0.95, y: 15, opacity: 0 });

        const tl = gsap.timeline();
        tl.to(overlay, { opacity: 1, duration: 0.3, ease: "power2.out" })
          .to(content, { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.15)" }, "-=0.2");
      }
    }
  }, [shouldRender, isOpen]);

  if (!shouldRender) return null;

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-50 flex justify-center items-center w-full h-full p-4 overflow-y-auto bg-[#03060b]/75 backdrop-blur-sm"
    >
      <div ref={contentRef} className="relative w-full max-w-2xl max-h-full">
        {/*  Modal content*/}
        <div className="relative bg-[#0d1527] border border-white/5 rounded-2xl shadow-2xl shadow-black/80">
          {/*  Modal header*/}
          <div className="flex items-center justify-between p-4 md:p-5 border-b border-white/5">
            <h3 className="text-lg font-extrabold text-slate-100">
              {title}
            </h3>

            <button
              type="button"
              className="text-slate-400 bg-transparent hover:bg-white/5 hover:text-white rounded-xl text-sm w-8 h-8 inline-flex justify-center items-center cursor-pointer transition-colors"
              onClick={onClose}
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
            </button>    
          </div>

          {/*  Modal body */}
          <div className="p-4 md:p-5 space-y-4">
            {children}
          </div>  
        </div> 
      </div>  
    </div>
  );
};

export default Modal;
