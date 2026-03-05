
// import { useState, useEffect } from "react";
// import API from "../services/api";
// import { io } from "socket.io-client";
// import "./DisplayBoard.css";
// const socket = io("http://localhost:5000");

// export default function DisplayBoard() {
//   const [queueData, setQueueData] = useState({
//     nowServing: null,
//     nextToken: null,
//     waitingTokens: []
//   });

//   const fetchQueue = async () => {
//     try {
//       const res = await API.get("/full-queue");
//       // Combine waiting + nowServing + nextToken for full table
//       const tokensTable = [];
//       if (res.data.nowServing) tokensTable.push({ ...res.data.nowServing, statusLabel: "Serving" });
//       if (res.data.nextToken && (!res.data.nowServing || res.data.nextToken.id !== res.data.nowServing.id)) {
//         tokensTable.push({ ...res.data.nextToken, statusLabel: "Next" });
//       }
//       const waitingWithStatus = res.data.waitingTokens.map(t => ({ ...t, statusLabel: "Waiting" }));
//       tokensTable.push(...waitingWithStatus);
//       setQueueData({ ...res.data, tableTokens: tokensTable });
//     } catch (err) {
//       console.error("Fetch Queue Error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchQueue();
//     socket.on("queueUpdated", fetchQueue);
//     return () => socket.off("queueUpdated");
//   }, []);

//   const renderStatus = (token) => {
//     if (token.statusLabel === "Serving") return <span style={{ color: "green", fontWeight: "bold" }}>Serving</span>;
//     if (token.statusLabel === "Next") return <span style={{ color: "orange", fontWeight: "bold" }}>Next</span>;
//     if (token.status === "completed") return <span style={{ color: "grey", textDecoration: "line-through" }}>Completed</span>;
//     return <span style={{ color: "blue" }}>Waiting</span>;
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Live Display Board</h2>

//       <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
//         <thead>
//           <tr style={{ backgroundColor: "#f0f0f0" }}>
//             <th style={{ border: "1px solid #ccc", padding: 8 }}>Token</th>
//             <th style={{ border: "1px solid #ccc", padding: 8 }}>Service Type</th>
//             <th style={{ border: "1px solid #ccc", padding: 8 }}>Priority</th>
//             <th style={{ border: "1px solid #ccc", padding: 8 }}>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {queueData.tableTokens && queueData.tableTokens.map(token => (
//             <tr key={token.id} style={{ backgroundColor: token.priority ? "#ffe6e6" : "white" }}>
//               <td style={{ border: "1px solid #ccc", padding: 8 }}>{token.token_number}</td>
//               <td style={{ border: "1px solid #ccc", padding: 8 }}>{token.service_type}</td>
//               <td style={{ border: "1px solid #ccc", padding: 8 }}>{token.priority ? "Yes" : "No"}</td>
//               <td style={{ border: "1px solid #ccc", padding: 8 }}>{renderStatus(token)}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
//adding working all
import { useState, useEffect } from "react";
import API from "../services/api";
import { io } from "socket.io-client";
import "./DisplayBoard.css";
const socket = io("http://localhost:5000");

export default function DisplayBoard() {
  const [queueData, setQueueData] = useState({
    nowServing: null,
    nextToken: null,
    waitingTokens: [],
    tableTokens: []
  });

  const fetchQueue = async () => {
    try {
      const res = await API.get("/full-queue");

      // Start with nowServing and nextToken
      const tokensTable = [];
      if (res.data.nowServing) {
        tokensTable.push({ ...res.data.nowServing, statusLabel: "Serving" });
      }
      if (res.data.nextToken && (!res.data.nowServing || res.data.nextToken.id !== res.data.nowServing.id)) {
        tokensTable.push({ ...res.data.nextToken, statusLabel: "Next" });
      }

      // Waiting tokens
      const waitingWithStatus = res.data.waitingTokens.map(t => ({ ...t, statusLabel: "Waiting" }));
      tokensTable.push(...waitingWithStatus);

      // Completed tokens
      const completedRes = await API.get("/tokens/completed");
      const completedWithStatus = completedRes.data.map(t => ({ ...t, statusLabel: "Completed" }));
      tokensTable.push(...completedWithStatus);

      setQueueData({ ...res.data, tableTokens: tokensTable });
    } catch (err) {
      console.error("Fetch Queue Error:", err);
    }
  };

  useEffect(() => {
    fetchQueue();
    socket.on("queueUpdated", fetchQueue);
    return () => socket.off("queueUpdated");
  }, []);

  const renderStatus = (token) => {
    if (token.statusLabel === "Serving") return <span style={{ color: "green", fontWeight: "bold" }}>Serving</span>;
    if (token.statusLabel === "Next") return <span style={{ color: "orange", fontWeight: "bold" }}>Next</span>;
    if (token.statusLabel === "Completed") return <span style={{ color: "grey", textDecoration: "line-through" }}>Completed</span>;
    return <span style={{ color: "blue" }}>Waiting</span>;
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Live Display Board</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Token</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Service Type</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Priority</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {queueData.tableTokens && queueData.tableTokens.map(token => (
            <tr key={token.id} style={{ backgroundColor: token.priority ? "#ffe6e6" : "white" }}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{token.token_number}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{token.service_type}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{token.priority ? "Yes" : "No"}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{renderStatus(token)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}