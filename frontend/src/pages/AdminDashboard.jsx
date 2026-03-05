
// import { useState, useEffect } from "react";
// import API from "../services/api";
// import { io } from "socket.io-client";
// import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend } from "recharts";
// import "./AdminDashboard.css";

// const socket = io("http://localhost:5000");

// export default function AdminDashboard() {
//   const [queueData, setQueueData] = useState({
//     nowServing: null,
//     nextToken: null,
//     waitingTokens: [],
//   });
//   const [notifications, setNotifications] = useState([]);
//   const [toasts, setToasts] = useState([]);
//   const [analytics, setAnalytics] = useState({
//     totalServed: 0,
//     totalWaiting: 0,
//     priorityCount: 0,
//     normalCount: 0,
//   });

//   // ---------------------------
//   // FETCH QUEUE
//   // ---------------------------
//   const fetchQueue = async () => {
//     try {
//       const res = await API.get("/full-queue");
//       const sortedWaiting = res.data.waitingTokens.sort((a, b) => b.priority - a.priority);
//       setQueueData({ ...res.data, waitingTokens: sortedWaiting });
//       updateAnalytics(res.data);
//     } catch (err) {
//       console.error("Fetch Queue Error:", err);
//     }
//   };

//   // ---------------------------
//   // UPDATE ANALYTICS
//   // ---------------------------
//   const updateAnalytics = (queue) => {
//     const totalWaiting = queue.waitingTokens.length + (queue.nextToken ? 1 : 0);
//     const priorityCount = queue.waitingTokens.filter(t => t.priority).length + (queue.nextToken?.priority ? 1 : 0);
//     const normalCount = totalWaiting - priorityCount;
//     const totalServed = queue.nowServing ? 1 : 0; // Simple count, can enhance later

//     setAnalytics({ totalServed, totalWaiting, priorityCount, normalCount });
//   };

//   // ---------------------------
//   // FETCH NOTIFICATIONS
//   // ---------------------------
//   const fetchNotifications = async () => {
//     try {
//       const res = await API.get("/notifications");
//       setNotifications(res.data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
//     } catch (err) {
//       console.error("Fetch Notifications Error:", err);
//     }
//   };

//   // ---------------------------
//   // QUEUE ACTIONS
//   // ---------------------------
//   const callNext = async () => {
//     try {
//       const res = await API.post("/call-next");
//       if (res.data.message) alert(res.data.message);
//       fetchQueue();
//     } catch (err) {
//       console.error("Call Next Error:", err);
//     }
//   };

//   const completeToken = async () => {
//     if (!queueData.nowServing) return;
//     try {
//       await API.put(`/complete/${queueData.nowServing.id}`);
//       fetchQueue();
//     } catch (err) {
//       console.error("Complete Token Error:", err);
//     }
//   };

//   // ---------------------------
//   // SOCKET.IO REAL-TIME UPDATES
//   // ---------------------------
//   useEffect(() => {
//     fetchQueue();
//     fetchNotifications();

//     socket.on("queueUpdated", fetchQueue);

//     socket.on("global_notification", (data) => {
//       // Play sound
//       const audio = new Audio("/assets/notification.mp3");
//       audio.play().catch(() => {});

//       // Toast
//       const toastId = Date.now();
//       setToasts(prev => [{ id: toastId, message: data.message }, ...prev]);
//       setTimeout(() => setToasts(prev => prev.filter(t => t.id !== toastId)), 5000);

//       // Add to notifications panel
//       setNotifications(prev => [{ ...data, created_at: new Date().toISOString(), is_read: false }, ...prev]);
//     });

//     return () => {
//       socket.off("queueUpdated");
//       socket.off("global_notification");
//     };
//   }, []);

//   // ---------------------------
//   // MARK NOTIFICATION AS READ
//   // ---------------------------
//   const markAsRead = async (notif) => {
//     if (notif.is_read) return;
//     try {
//       await API.put(`/notifications/mark-read/${notif.id}`);
//       setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, is_read: true } : n));
//     } catch (err) {
//       console.error("Mark Read Error:", err);
//     }
//   };

//   // ---------------------------
//   // RENDER TOKEN
//   // ---------------------------
//   const renderToken = (token) => (
//     <>
//       {token.token_number} - {token.service_type}{" "}
//       {token.priority && <span style={{ color: "red", fontWeight: "bold" }}>[PRIORITY]</span>}
//     </>
//   );

//   return (
//     <div style={{ padding: 20, display: "flex", gap: "50px" }}>
//       {/* Queue Panel */}
//       <div style={{ flex: 1 }}>
//         <h2>Admin Dashboard</h2>
//         <div style={{ marginBottom: 20 }}>
//           <button onClick={callNext} style={{ marginRight: 10 }}>Call Next Token</button>
//           <button onClick={completeToken} disabled={!queueData.nowServing}>Complete Token</button>
//         </div>

//         <div style={{ marginTop: 20 }}>
//           <h3>Now Serving:</h3>
//           <p>{queueData.nowServing ? renderToken(queueData.nowServing) : "None"}</p>

//           <h3>Next Token:</h3>
//           <p>{queueData.nextToken ? renderToken(queueData.nextToken) : "None"}</p>

//           <h3>Waiting Tokens ({queueData.waitingTokens.length}):</h3>
//           {queueData.waitingTokens.length > 0 ? (
//             <ul>{queueData.waitingTokens.map(t => <li key={t.id}>{renderToken(t)}</li>)}</ul>
//           ) : (
//             <p>No tokens waiting</p>
//           )}
//         </div>

//         {/* --------------------------- */}
//         {/* Analytics Panel */}
//         {/* --------------------------- */}
//         <div style={{ marginTop: 40 }}>
//           <h3>Analytics</h3>
//           <BarChart width={300} height={200} data={[{ name: 'Now Serving', value: analytics.totalServed }, { name: 'Waiting', value: analytics.totalWaiting }]}>
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="value" fill="#8884d8" />
//           </BarChart>

//           <PieChart width={300} height={200}>
//             <Pie
//               data={[
//                 { name: "Priority", value: analytics.priorityCount },
//                 { name: "Normal", value: analytics.normalCount }
//               ]}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={60}
//               fill="#82ca9d"
//               label
//             >
//               <Cell key="priority" fill="#ff6666" />
//               <Cell key="normal" fill="#66b3ff" />
//             </Pie>
//             <Tooltip />
//             <Legend />
//           </PieChart>
//         </div>
//       </div>

//       {/* Notifications Panel */}
//       <div style={{ flex: 1 }}>
//         <h2>Notifications</h2>
//         {notifications.length > 0 ? (
//           <ul style={{ listStyle: "none", padding: 0 }}>
//             {notifications.map(n => (
//               <li
//                 key={n.id || n.created_at}
//                 onClick={() => markAsRead(n)}
//                 style={{
//                   padding: "5px 10px",
//                   marginBottom: 5,
//                   cursor: "pointer",
//                   backgroundColor: n.is_read ? "#f5f5f5" : "#ffeeba",
//                   fontWeight: n.is_read ? "normal" : "bold",
//                   borderRadius: 4,
//                 }}
//               >
//                 <strong>{new Date(n.created_at).toLocaleTimeString()}</strong>: {n.message}
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p>No notifications yet</p>
//         )}
//       </div>

//       {/* Toasts */}
//       <div className="toast-container">
//         {toasts.map(t => (
//           <div key={t.id} className="toast">{t.message}</div>
//         ))}
//       </div>
//     </div>
//   );
// }
//add analytics
import { useState, useEffect } from "react";
import API from "../services/api";
import "./AdminDashboard.css";
export default function AdminDashboard() {
  const [queueData, setQueueData] = useState({
    nowServing: null,
    nextToken: null,
    waitingTokens: [],
  });

  const fetchQueue = async () => {
    try {
      const res = await API.get("/full-queue");
      const sortedWaiting = res.data.waitingTokens.sort((a, b) => b.priority - a.priority);
      setQueueData({ ...res.data, waitingTokens: sortedWaiting });
    } catch (err) {
      console.error("Fetch Queue Error:", err);
    }
  };

  const callNext = async () => {
    try {
      const res = await API.post("/call-next");
      if (res.data.message) alert(res.data.message);
      fetchQueue();
    } catch (err) {
      console.error("Call Next Error:", err);
    }
  };

  const completeToken = async () => {
    if (!queueData.nowServing) return;
    try {
      await API.put(`/complete/${queueData.nowServing.id}`);
      fetchQueue();
    } catch (err) {
      console.error("Complete Token Error:", err);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const renderToken = (token) => (
    <>
      {token.token_number} - {token.service_type}{" "}
      {token.priority && <span style={{ color: "red", fontWeight: "bold" }}>[PRIORITY]</span>}
    </>
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>

      <div style={{ marginBottom: 20 }}>
        <button onClick={callNext} style={{ marginRight: 10 }}>Call Next Token</button>
        <button onClick={completeToken} disabled={!queueData.nowServing}>Complete Token</button>
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Now Serving:</h3>
        <p>{queueData.nowServing ? renderToken(queueData.nowServing) : "None"}</p>

        <h3>Next Token:</h3>
        <p>{queueData.nextToken ? renderToken(queueData.nextToken) : "None"}</p>

        <h3>Waiting Tokens ({queueData.waitingTokens.length}):</h3>
        {queueData.waitingTokens.length > 0 ? (
          <ul>
            {queueData.waitingTokens.map((t) => (
              <li key={t.id}>{renderToken(t)}</li>
            ))}
          </ul>
        ) : (
          <p>No tokens waiting</p>
        )}
      </div>
    </div>
  );
}