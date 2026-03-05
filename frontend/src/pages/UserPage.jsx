
import { useState, useEffect } from "react";
import API from "../services/api";
import { io } from "socket.io-client";
import "./UserPage.css";
const socket = io("http://localhost:5000");

export default function UserPage() {
  const [serviceType, setServiceType] = useState("");
  const [priority, setPriority] = useState(false);
  const [yourToken, setYourToken] = useState(null);
  const [estimatedTime, setEstimatedTime] = useState("Calculating...");
  const [queueData, setQueueData] = useState({
    nowServing: null,
    nextToken: null,
    waitingTokens: []
  });

  const fetchQueue = async () => {
    const res = await API.get("/full-queue");
    const sortedWaiting = res.data.waitingTokens.sort((a, b) => b.priority - a.priority);
    setQueueData({ ...res.data, waitingTokens: sortedWaiting });
  };

  const fetchEstimatedTime = async (tokenNumber) => {
    try {
      const res = await API.get(`/token-waiting-time/${tokenNumber}`);
      setEstimatedTime(res.data.estimated_waiting_time);
    } catch (err) {
      console.error("Estimated Time Error:", err);
      setEstimatedTime("Error calculating time");
    }
  };

  const generateToken = async () => {
    if (!serviceType) return alert("Enter service type");

    const res = await API.post("/generate", { service_type: serviceType, priority });
    setYourToken(res.data);
    setServiceType("");
    setPriority(false);

    fetchQueue();
    fetchEstimatedTime(res.data.token_number);
  };

  useEffect(() => {
    fetchQueue();
    socket.on("queueUpdated", () => {
      fetchQueue();
      if (yourToken) fetchEstimatedTime(yourToken.token_number);
    });
    return () => socket.off("queueUpdated");
  }, [yourToken]);

  const renderToken = (token) => (
    <>
      {token.token_number} - {token.service_type}{" "}
      {token.priority && <span style={{ color: "red", fontWeight: "bold" }}>[PRIORITY]</span>}
    </>
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Generate Your Token</h2>

      <input
        type="text"
        placeholder="Enter Service Type"
        value={serviceType}
        onChange={(e) => setServiceType(e.target.value)}
        style={{ marginRight: 10 }}
      />
      <label>
        <input
          type="checkbox"
          checked={priority}
          onChange={(e) => setPriority(e.target.checked)}
          style={{ marginRight: 5 }}
        />
        Priority
      </label>

      <button onClick={generateToken} style={{ marginLeft: 10 }}>Generate</button>

      {yourToken && (
        <div style={{ marginTop: 20 }}>
          <h3>Your Token: {renderToken(yourToken)}</h3>
          <p>Estimated Waiting Time: {estimatedTime}</p>
        </div>
      )}

      <div style={{ marginTop: 30 }}>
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