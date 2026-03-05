// // // // import { Link } from "react-router-dom";
// // // // import "./Navbar.css";
// // // // export default function Navbar() {
// // // //   return (
// // // //     <nav style={{ padding: 15, background: "#222" }}>
// // // //       <Link to="/" style={{ color: "white", marginRight: 20 }}>User</Link>
// // // //       <Link to="/admin" style={{ color: "white", marginRight: 20 }}>Admin</Link>
// // // //       <Link to="/display" style={{ color: "white" }}>Display</Link>
// // // //     </nav>
// // // //   );
// // // // }
// // // //working adding notification
// // // import { Link } from "react-router-dom";
// // // import { useEffect, useState } from "react";
// // // import { io } from "socket.io-client";
// // // import "./Navbar.css";

// // // // Create socket connection (same backend port)
// // // const socket = io("http://localhost:5000", {
// // //   transports: ["websocket"],
// // //   reconnection: true
// // // });

// // // export default function Navbar() {

// // //   const [notifications, setNotifications] = useState([]);
// // //   const [unreadCount, setUnreadCount] = useState(0);
// // //   const [open, setOpen] = useState(false);

// // //   useEffect(() => {

// // //     socket.on("global_notification", (data) => {
// // //       setNotifications((prev) => [
// // //         { message: data.message, time: new Date().toLocaleTimeString() },
// // //         ...prev
// // //       ]);

// // //       setUnreadCount((prev) => prev + 1);
// // //     });

// // //     return () => {
// // //       socket.off("global_notification");
// // //     };

// // //   }, []);

// // //   const toggleDropdown = () => {
// // //     setOpen(!open);
// // //     setUnreadCount(0); // Mark all as read
// // //   };

// // //   return (
// // //     <nav style={{
// // //       padding: 15,
// // //       background: "#222",
// // //       display: "flex",
// // //       justifyContent: "space-between",
// // //       alignItems: "center",
// // //       color: "white"
// // //     }}>
// // //       <div>
// // //         <Link to="/" style={{ color: "white", marginRight: 20 }}>User</Link>
// // //         <Link to="/admin" style={{ color: "white", marginRight: 20 }}>Admin</Link>
// // //         <Link to="/display" style={{ color: "white" }}>Display</Link>
// // //       </div>

// // //       {/* 🔔 Notification Bell */}
// // //       <div style={{ position: "relative", cursor: "pointer" }}>
// // //         <span onClick={toggleDropdown} style={{ fontSize: 22 }}>
// // //           🔔
// // //         </span>

// // //         {unreadCount > 0 && (
// // //           <span style={{
// // //             position: "absolute",
// // //             top: -5,
// // //             right: -10,
// // //             background: "red",
// // //             color: "white",
// // //             borderRadius: "50%",
// // //             padding: "2px 6px",
// // //             fontSize: 12
// // //           }}>
// // //             {unreadCount}
// // //           </span>
// // //         )}

// // //         {/* 📜 Dropdown Panel */}
// // //         {open && (
// // //           <div style={{
// // //             position: "absolute",
// // //             right: 0,
// // //             marginTop: 10,
// // //             width: 300,
// // //             background: "white",
// // //             color: "black",
// // //             borderRadius: 8,
// // //             boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
// // //             maxHeight: 300,
// // //             overflowY: "auto",
// // //             zIndex: 1000
// // //           }}>
// // //             {notifications.length === 0 ? (
// // //               <div style={{ padding: 10 }}>No Notifications</div>
// // //             ) : (
// // //               notifications.map((n, index) => (
// // //                 <div key={index} style={{
// // //                   padding: 10,
// // //                   borderBottom: "1px solid #eee"
// // //                 }}>
// // //                   <div>{n.message}</div>
// // //                   <small style={{ color: "gray" }}>{n.time}</small>
// // //                 </div>
// // //               ))
// // //             )}
// // //           </div>
// // //         )}
// // //       </div>
// // //     </nav>
// // //   );
// // // }
// // //add analytics
// // import { Link } from "react-router-dom";
// // import { useEffect, useState } from "react";
// // import { io } from "socket.io-client";
// // import "./Navbar.css";

// // const socket = io("http://localhost:5000", { transports: ["websocket"], reconnection: true });

// // export default function Navbar() {
// //   const [notifications, setNotifications] = useState([]);
// //   const [unreadCount, setUnreadCount] = useState(0);
// //   const [open, setOpen] = useState(false);

// //   useEffect(() => {
// //     socket.on("global_notification", (data) => {
// //       const newNotif = { message: data.message, time: new Date().toLocaleTimeString(), read: false };

// //       // Play sound
// //       const audio = new Audio("/assets/notification.mp3");
// //       audio.play().catch((err) => console.error(err));

// //       setNotifications((prev) => [newNotif, ...prev]);
// //       setUnreadCount((prev) => prev + 1);
// //     });

// //     return () => socket.off("global_notification");
// //   }, []);

// //   const toggleDropdown = () => {
// //     setOpen(!open);
// //     setUnreadCount(0); // Mark all as read visually
// //     setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
// //   };

// //   return (
// //     <nav style={{
// //       padding: 15,
// //       background: "#222",
// //       display: "flex",
// //       justifyContent: "space-between",
// //       alignItems: "center",
// //       color: "white"
// //     }}>
// //       <div>
// //         <Link to="/" style={{ color: "white", marginRight: 20 }}>User</Link>
// //         <Link to="/admin" style={{ color: "white", marginRight: 20 }}>Admin</Link>
        
// //         <Link to="/display" style={{ color: "white" }}>Display</Link>
// //         <Link to="/analytics" style={{ color: "white", marginRight: 20 }}>Analytics</Link>
// //       </div>

// //       {/* 🔔 Notification Bell */}
// //       <div style={{ position: "relative", cursor: "pointer" }}>
// //         <span onClick={toggleDropdown} style={{ fontSize: 22 }}>🔔 </span>

// //         {unreadCount > 0 && (
// //           <span style={{
// //             position: "absolute",
// //             top: -5,
// //             right: -10,
// //             background: "red",
// //             color: "white",
// //             borderRadius: "50%",
// //             padding: "2px 6px",
// //             fontSize: 12
// //           }}>
// //             {unreadCount}
// //           </span>
// //         )}

// //         {open && (
// //           <div style={{
// //             position: "absolute",
// //             right: 0,
// //             marginTop: 10,
// //             width: 300,
// //             background: "white",
// //             color: "black",
// //             borderRadius: 8,
// //             boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
// //             maxHeight: 300,
// //             overflowY: "auto",
// //             zIndex: 1000
// //           }}>
// //             {notifications.length === 0 ? (
// //               <div style={{ padding: 10 }}>No Notifications</div>
// //             ) : (
// //               notifications.map((n, index) => (
// //                 <div key={index} style={{
// //                   padding: 10,
// //                   borderBottom: "1px solid #eee",
// //                   backgroundColor: n.read ? "#f5f5f5" : "#ffeeba",
// //                   fontWeight: n.read ? "normal" : "bold",
// //                   cursor: "pointer"
// //                 }}>
// //                   <div>{n.message}</div>
// //                   <small style={{ color: "gray" }}>{n.time}</small>
// //                 </div>
// //               ))
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </nav>
// //   );
// // }
// //delete
// import { Link } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { io } from "socket.io-client";
// import "./Navbar.css";
// const socket = io("http://localhost:5000", {
//   transports: ["websocket"],
//   reconnection: true,
// });

// export default function Navbar() {
//   const [notifications, setNotifications] = useState([]);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [open, setOpen] = useState(false);

//   // ✅ Fetch notifications from DB
//   const fetchNotifications = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/notifications");
//       const data = await res.json();
//       setNotifications(data);
//       setUnreadCount(data.filter(n => !n.is_read).length);
//     } catch (error) {
//       console.error("Fetch Notification Error:", error);
//     }
//   };

//   useEffect(() => {
//     fetchNotifications();

//     // 🔔 Listen for new notifications
//     socket.on("global_notification", () => {
//       fetchNotifications();
//     });

//     return () => socket.off("global_notification");
//   }, []);

//   // ✅ Delete notification
//   const deleteNotification = async (id) => {
//     try {
//       await fetch(`http://localhost:5000/notifications/${id}`, {
//         method: "DELETE",
//       });

//       setNotifications(prev => prev.filter(n => n.id !== id));
//       setUnreadCount(prev => prev - 1);
//     } catch (error) {
//       console.error("Delete Error:", error);
//     }
//   };

//   // ✅ Mark as read when opening dropdown
//   const toggleDropdown = async () => {
//     setOpen(!open);

//     if (!open) {
//       notifications.forEach(async (n) => {
//         if (!n.is_read) {
//           await fetch(`http://localhost:5000/notifications/mark-read/${n.id}`, {
//             method: "PUT",
//           });
//         }
//       });

//       fetchNotifications();
//     }
//   };

//   return (
//     <nav style={{
//       padding: 15,
//       background: "#222",
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "center",
//       color: "white"
//     }}>
//       <div>
//         <Link to="/" style={{ color: "white", marginRight: 20 }}>User</Link>
//         <Link to="/admin" style={{ color: "white", marginRight: 20 }}>Admin</Link>
//         <Link to="/display" style={{ color: "white", marginRight: 20 }}>Display</Link>
//         <Link to="/analytics" style={{ color: "white" }}>Analytics</Link>
//       </div>

//       {/* 🔔 Notification Bell */}
//       <div style={{ position: "relative", cursor: "pointer" }}>
//         <span onClick={toggleDropdown} style={{ fontSize: 22 }}>🔔</span>

//         {unreadCount > 0 && (
//           <span style={{
//             position: "absolute",
//             top: -5,
//             right: -10,
//             background: "red",
//             color: "white",
//             borderRadius: "50%",
//             padding: "2px 6px",
//             fontSize: 12
//           }}>
//             {unreadCount}
//           </span>
//         )}

//         {open && (
//           <div style={{
//             position: "absolute",
//             right: 0,
//             marginTop: 10,
//             width: 320,
//             background: "white",
//             color: "black",
//             borderRadius: 8,
//             boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
//             maxHeight: 350,
//             overflowY: "auto",
//             zIndex: 1000
//           }}>
//             {notifications.length === 0 ? (
//               <div style={{ padding: 15 }}>No Notifications</div>
//             ) : (
//               notifications.map((n) => (
//                 <div key={n.id} style={{
//                   padding: 10,
//                   borderBottom: "1px solid #eee",
//                   backgroundColor: n.is_read ? "#f5f5f5" : "#ffeeba",
//                   fontWeight: n.is_read ? "normal" : "bold"
//                 }}>
//                   <div>{n.message}</div>
//                   <small style={{ color: "gray" }}>
//                     {new Date(n.created_at).toLocaleString()}
//                   </small>

//                   <br />

//                   <button
//                     onClick={() => deleteNotification(n.id)}
//                     style={{
//                       marginTop: 5,
//                       background: "red",
//                       color: "white",
//                       border: "none",
//                       padding: "4px 8px",
//                       borderRadius: 4,
//                       cursor: "pointer"
//                     }}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               ))
//             )}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }
//global
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./Navbar.css";

const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  reconnection: true,
});

export default function Navbar() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);

  // ✅ Fetch notifications from DB
  const fetchNotifications = async () => {
    try {
      const res = await fetch("http://localhost:5000/notifications");
      const data = await res.json();
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.is_read).length);
    } catch (error) {
      console.error("Fetch Notification Error:", error);
    }
  };

  useEffect(() => {
    // Load existing notifications (Persistent after refresh)
    fetchNotifications();

    // 🔔 Listen for real-time GLOBAL notifications
    socket.on("global_notification", (newNotification) => {
      // Add new notification to top instantly
      setNotifications(prev => [newNotification, ...prev]);

      if (!newNotification.is_read) {
        setUnreadCount(prev => prev + 1);
      }

      // 🔊 Optional sound
      const audio = new Audio("/assets/notification.mp3");
      audio.play().catch(() => {});
    });

    return () => socket.off("global_notification");
  }, []);

  // ✅ Delete notification
  const deleteNotification = async (id) => {
    try {
      await fetch(`http://localhost:5000/notifications/${id}`, {
        method: "DELETE",
      });

      setNotifications(prev => prev.filter(n => n.id !== id));
      setUnreadCount(prev => (prev > 0 ? prev - 1 : 0));
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  // ✅ Mark all as read when opening dropdown
  const toggleDropdown = async () => {
    setOpen(!open);

    if (!open) {
      try {
        await Promise.all(
          notifications.map((n) =>
            !n.is_read
              ? fetch(`http://localhost:5000/notifications/mark-read/${n.id}`, {
                  method: "PUT",
                })
              : null
          )
        );

        fetchNotifications();
      } catch (error) {
        console.error("Mark Read Error:", error);
      }
    }
  };

  return (
    <nav
      style={{
        padding: 15,
        background: "#222",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      <div>
        <Link to="/" style={{ color: "white", marginRight: 20 }}>User</Link>
        <Link to="/admin" style={{ color: "white", marginRight: 20 }}>Admin</Link>
        <Link to="/display" style={{ color: "white", marginRight: 20 }}>Display</Link>
        <Link to="/analytics" style={{ color: "white" }}>Analytics</Link>
      </div>

      {/* 🔔 Notification Bell */}
      <div style={{ position: "relative", cursor: "pointer" }}>
        <span onClick={toggleDropdown} style={{ fontSize: 22 }}>🔔</span>

        {unreadCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: -5,
              right: -10,
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: 12,
            }}
          >
            {unreadCount}
          </span>
        )}

        {open && (
          <div
            style={{
              position: "absolute",
              right: 0,
              marginTop: 10,
              width: 320,
              background: "white",
              color: "black",
              borderRadius: 8,
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              maxHeight: 350,
              overflowY: "auto",
              zIndex: 1000,
            }}
          >
            {notifications.length === 0 ? (
              <div style={{ padding: 15 }}>No Notifications</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: 10,
                    borderBottom: "1px solid #eee",
                    backgroundColor: n.is_read ? "#f5f5f5" : "#ffeeba",
                    fontWeight: n.is_read ? "normal" : "bold",
                  }}
                >
                  <div>{n.message}</div>
                  <small style={{ color: "gray" }}>
                    {new Date(n.created_at).toLocaleString()}
                  </small>

                  <br />

                  <button
                    onClick={() => deleteNotification(n.id)}
                    style={{
                      marginTop: 5,
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "4px 8px",
                      borderRadius: 4,
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </nav>
  );
}