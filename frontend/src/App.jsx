// import React from 'react'
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from 'react-router-dom';

// import Login from './pages/Auth/Login.jsx';
// import SignUp from './pages/Auth/SignUp.jsx'
// import Home from './Dashboard/Home.jsx';
// import Income from './Dashboard/Income.jsx';
// import Expense from './Dashboard/Expense.jsx';
// import UserProvider from './context/userContext.jsx';
// import { Toaster } from 'react-hot-toast';

// const App = () => {
//   return (
//     <UserProvider>
//     <div>
//      <Router>
//       <Routes>
//         <Route path="/" element={<Root />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signUp" element={<SignUp />} />
//         <Route path="/dashboard" element={<Home />} />
//         <Route path="/income" element={<Income />} />
//         <Route path="/expense" element={<Expense />} />
//       </Routes>
//      </Router>
//     </div>

//     <Toaster
//     toastOptions={{
//       className: "",
//       style: {
//         fontSize: '13px'
//       }
//     }}
//     />
//     </UserProvider>
//   )
// }

// export default App


// const Root = () => {
//   //Check if token exsists in localstorage
//   const isAuthenticated = !!localStorage.getItem("token");

//   //Redirected to dashboard if authenticated otherwise to login
//   return isAuthenticated ? (
//     <Navigate to="/dashboard" />
//   ) : (
//     <Navigate to="login" />
//   )
// }

import React, { useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";

import Login from "./pages/Auth/Login.jsx";
import SignUp from "./pages/Auth/SignUp.jsx";
import Home from "./Dashboard/Home.jsx";
import Income from "./Dashboard/Income.jsx";
import Expense from "./Dashboard/Expense.jsx";
import Budgets from "./Dashboard/Budgets.jsx";
import UserProvider from "./context/UserContext.jsx";
import { Toaster } from "react-hot-toast";

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <UserProvider>
      <Router>
        <RoutesWithTransitions />
      </Router>
      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
        }}
      />
    </UserProvider>
  );
};

const GsapTransition = ({ children, transitionType = "fade-slide" }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      // Clear any previous animations
      gsap.killTweensOf(el);
      
      const items = el.querySelectorAll(".animate-item");
      const tl = gsap.timeline();

      // Base fade-in for container to avoid layout flash
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });

      if (items.length > 0) {
        // Staggered animations for child items
        gsap.killTweensOf(items);
        if (transitionType === "fade-slide") {
          tl.fromTo(
            items,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.06 },
            "-=0.15"
          );
        } else if (transitionType === "scale-up") {
          tl.fromTo(
            items,
            { opacity: 0, scale: 0.96, y: 15 },
            { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: "back.out(1.15)", stagger: 0.06 },
            "-=0.15"
          );
        } else if (transitionType === "rotate-in") {
          tl.fromTo(
            items,
            { opacity: 0, rotationX: 12, transformPerspective: 800, y: 15 },
            { opacity: 1, rotationX: 0, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 },
            "-=0.15"
          );
        } else if (transitionType === "slide-right") {
          tl.fromTo(
            items,
            { opacity: 0, x: -25 },
            { opacity: 1, x: 0, duration: 0.65, ease: "power3.out", stagger: 0.06 },
            "-=0.15"
          );
        }
      } else {
        // Fallback: Animate container itself if no staggered items are present
        if (transitionType === "fade-slide") {
          tl.fromTo(
            el,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
            "-=0.15"
          );
        } else if (transitionType === "scale-up") {
          tl.fromTo(
            el,
            { opacity: 0, scale: 0.96, y: 15 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.1)" },
            "-=0.15"
          );
        } else if (transitionType === "rotate-in") {
          tl.fromTo(
            el,
            { opacity: 0, rotationX: 15, transformPerspective: 800 },
            { opacity: 1, rotationX: 0, duration: 0.7, ease: "power2.out" },
            "-=0.15"
          );
        } else if (transitionType === "slide-right") {
          tl.fromTo(
            el,
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
            "-=0.15"
          );
        }
      }
    }
  }, [transitionType, children]);

  return <div ref={containerRef}>{children}</div>;
};

const RoutesWithTransitions = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = React.useState(location);
  const darkCurtainRef = useRef(null);
  const accentCurtainRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setDisplayLocation(location);

          const exitTl = gsap.timeline();
          exitTl.to(darkCurtainRef.current, {
            xPercent: 100,
            duration: 0.45,
            ease: "power3.inOut"
          })
          .to(accentCurtainRef.current, {
            xPercent: 100,
            duration: 0.45,
            ease: "power3.inOut"
          }, "-=0.35")
          .set([darkCurtainRef.current, accentCurtainRef.current], {
            xPercent: -100,
            pointerEvents: "none"
          });
        }
      });

      timelineRef.current = tl;

      gsap.set([darkCurtainRef.current, accentCurtainRef.current], { 
        xPercent: -100,
        pointerEvents: "auto"
      });

      tl.to(darkCurtainRef.current, {
        xPercent: 0,
        duration: 0.45,
        ease: "power3.inOut"
      })
      .to(accentCurtainRef.current, {
        xPercent: 0,
        duration: 0.45,
        ease: "power3.inOut"
      }, "-=0.35");
    }
  }, [location, displayLocation.pathname]);

  return (
    <>
      <div
        ref={darkCurtainRef}
        className="fixed inset-0 z-[9998] pointer-events-none bg-[#090d16] transform -translate-x-full"
        style={{ width: "100vw", height: "100vh" }}
      />
      <div
        ref={accentCurtainRef}
        className="fixed inset-0 z-[9999] pointer-events-none bg-gradient-to-r from-[#ff6b35] to-[#ffb703] transform -translate-x-full flex items-center justify-center"
        style={{ width: "100vw", height: "100vh" }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      </div>

      <Routes location={displayLocation} key={displayLocation.pathname}>
        <Route path="/" element={<Root />} />
        <Route
          path="/login"
          element={
            <GsapTransition transitionType="scale-up">
              <Login />
            </GsapTransition>
          }
        />
        <Route
          path="/signUp"
          element={
            <GsapTransition transitionType="rotate-in">
              <SignUp />
            </GsapTransition>
          }
        />
        <Route
          path="/dashboard"
          element={
            <GsapTransition transitionType="fade-slide">
              <Home />
            </GsapTransition>
          }
        />
        <Route
          path="/income"
          element={
            <GsapTransition transitionType="slide-right">
              <Income />
            </GsapTransition>
          }
        />
        <Route
          path="/expense"
          element={
            <GsapTransition transitionType="fade-slide">
              <Expense />
            </GsapTransition>
          }
        />
        <Route
          path="/budgets"
          element={
            <GsapTransition transitionType="scale-up">
              <Budgets />
            </GsapTransition>
          }
        />
      </Routes>
    </>
  );
};

const Root = () => {
  // Check if token exists in localStorage
  const isAuthenticated = !!localStorage.getItem("token");

  // Redirect to dashboard if authenticated, otherwise to login
  return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="login" />;
};

export default App;
