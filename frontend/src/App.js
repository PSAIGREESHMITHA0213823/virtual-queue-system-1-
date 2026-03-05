// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import UserPage from "./pages/UserPage";
// // import AdminDashboard from "./pages/AdminDashboard";
// // import DisplayBoard from "./pages/DisplayBoard";

// // export default function App() {
// //   return (
// //     <BrowserRouter>
// //       <Navbar />
// //       <Routes>
// //         <Route path="/" element={<UserPage />} />
// //         <Route path="/admin" element={<AdminDashboard />} />
// //         <Route path="/display" element={<DisplayBoard />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }
// //today pop-up
// // ==============================
// // App.js
// // ==============================

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useEffect } from "react";
// import { io } from "socket.io-client";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import Navbar from "./components/Navbar";
// import UserPage from "./pages/UserPage";
// import AdminDashboard from "./pages/AdminDashboard";
// import DisplayBoard from "./pages/DisplayBoard";

// // ✅ Create persistent socket connection
// const socket = io("http://localhost:5000", {
//   transports: ["websocket"],
//   reconnection: true
// });

// export default function App() {

//   useEffect(() => {

//     // ✅ Listen for Global Notifications
//     socket.on("global_notification", (data) => {
//       toast.info(data.message, {
//         position: "top-right",
//         autoClose: 3000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true
//       });
//     });

//     return () => {
//       socket.off("global_notification");
//     };

//   }, []);

//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<UserPage />} />
//         <Route path="/admin" element={<AdminDashboard />} />
//         <Route path="/display" element={<DisplayBoard />} />
//       </Routes>

//       {/* ✅ Global Notification Container */}
//       <ToastContainer />
//     </BrowserRouter>
//   );
// }
//sound
// ==============================
// App.js
// ==============================

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import UserPage from "./pages/UserPage";
import AdminDashboard from "./pages/AdminDashboard";
import DisplayBoard from "./pages/DisplayBoard";
import Analytics from "./pages/Analytics";
// 🔊 Import notification sound
import notificationSound from "./assets/notification.mp3"; 
// If not working, change to .wav

// ✅ Create persistent socket connection
const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  reconnection: true
});

export default function App() {

  const audioRef = useRef(null);

  useEffect(() => {

    socket.on("global_notification", (data) => {

      // 🔔 Show popup
      toast.info(data.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });

      // 🔊 Play sound safely
      if (audioRef.current) {
        audioRef.current.currentTime = 0; // restart sound
        audioRef.current.play().catch(() => {
          console.log("Autoplay blocked until user interaction");
        });
      }

    });

    return () => {
      socket.off("global_notification");
    };

  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<UserPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/display" element={<DisplayBoard />} />
         <Route path="/analytics" element={<Analytics />} />
      </Routes>

      {/* 🔊 Hidden Audio Element */}
      <audio ref={audioRef} src={notificationSound} preload="auto" />

      {/* 🔔 Toast Container */}
      <ToastContainer />
    </BrowserRouter>
  );
}