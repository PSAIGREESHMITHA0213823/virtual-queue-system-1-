

// // // // 🔹 Estimated waiting time for a specific token (UserPage)
// // // const pool = require("../config/db");

// // // // 🔹 Generate Token
// // // exports.generateToken = async (req, res, io) => {
// // //   try {
// // //     const { service_type, priority } = req.body;

// // //     if (!service_type) {
// // //       return res.status(400).json({ error: "Service type required" });
// // //     }

// // //     const countRes = await pool.query("SELECT COUNT(*) FROM tokens");
// // //     const tokenNumber = "T" + (parseInt(countRes.rows[0].count) + 1);

// // //     const newToken = await pool.query(
// // //       `INSERT INTO tokens (token_number, service_type, priority)
// // //        VALUES ($1, $2, $3)
// // //        RETURNING *`,
// // //       [tokenNumber, service_type, priority || false]
// // //     );

// // //     io.emit("queueUpdated");
// // //     res.status(201).json(newToken.rows[0]);
// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({ error: "Server error" });
// // //   }
// // // };

// // // // 🔹 Get Queue Status (all waiting tokens)
// // // exports.getQueueStatus = async (req, res) => {
// // //   try {
// // //     const tokens = await pool.query(
// // //       `SELECT * FROM tokens
// // //        WHERE status='waiting'
// // //        ORDER BY priority DESC, created_at ASC`
// // //     );
// // //     res.json(tokens.rows);
// // //   } catch (error) {
// // //     res.status(500).json({ error: "Server error" });
// // //   }
// // // };

// // // // 🔹 Call Next Token
// // // exports.callNextToken = async (req, res, io) => {
// // //   console.log("Call Next hit");
// // //   try {
// // //     const nextRes = await pool.query(
// // //       `SELECT * FROM tokens
// // //        WHERE status='waiting'
// // //        ORDER BY priority DESC, created_at ASC
// // //        LIMIT 1`
// // //     );

// // //     const nextToken = nextRes.rows[0];
// // //     console.log("Next Token from DB:", nextToken);

// // //     if (!nextToken) return res.json({ message: "No tokens waiting" });

// // //     await pool.query(
// // //       `UPDATE tokens
// // //        SET status='serving', served_at=NOW()
// // //        WHERE id=$1`,
// // //       [nextToken.id]
// // //     );

// // //     io.emit("queueUpdated");
// // //     res.json(nextToken);
// // //   } catch (error) {
// // //     console.error("Call Next Token Error:", error);
// // //     res.status(500).json({ error: "Server error" });
// // //   }
// // // };

// // // // 🔹 Complete Token
// // // exports.completeToken = async (req, res, io) => {
// // //   try {
// // //     const { id } = req.params;
// // //     await pool.query(
// // //       `UPDATE tokens
// // //        SET status='completed'
// // //        WHERE id=$1`,
// // //       [id]
// // //     );
// // //     io.emit("queueUpdated");
// // //     res.json({ message: "Token completed" });
// // //   } catch (error) {
// // //     res.status(500).json({ error: "Server error" });
// // //   }
// // // };

// // // // 🔹 Estimated Waiting Time for a specific token
// // // exports.getTokenWaitingTime = async (req, res) => {
// // //   try {
// // //     const { tokenNumber } = req.params;

// // //     const waitingRes = await pool.query(
// // //       `SELECT * FROM tokens
// // //        WHERE status='waiting'
// // //        ORDER BY priority DESC, created_at ASC`
// // //     );

// // //     const waitingTokens = waitingRes.rows;
// // //     const position = waitingTokens.findIndex(t => t.token_number === tokenNumber);

// // //     if (position === -1) {
// // //       return res.json({ estimated_waiting_time: "Already serving or completed" });
// // //     }

// // //     const avgServiceTime = 5; // minutes per token
// // //     const estimatedTime = (position + 1) * avgServiceTime;

// // //     res.json({ estimated_waiting_time: `${estimatedTime} minutes` });
// // //   } catch (error) {
// // //     console.error("Token Waiting Time Error:", error);
// // //     res.status(500).json({ error: "Server error" });
// // //   }
// // // };

// // // // 🔹 Full Queue Info (for display/admin)
// // // exports.getFullQueue = async (req, res) => {
// // //   try {
// // //     const servingRes = await pool.query(
// // //       `SELECT * FROM tokens
// // //        WHERE status='serving'
// // //        ORDER BY served_at ASC
// // //        LIMIT 1`
// // //     );
// // //     const nowServing = servingRes.rows[0] || null;

// // //     const nextRes = await pool.query(
// // //       `SELECT * FROM tokens
// // //        WHERE status='waiting'
// // //        ORDER BY priority DESC, created_at ASC
// // //        LIMIT 1`
// // //     );
// // //     const nextToken = nextRes.rows[0] || null;

// // //     const waitingRes = await pool.query(
// // //       `SELECT * FROM tokens
// // //        WHERE status='waiting'
// // //        ORDER BY priority DESC, created_at ASC
// // //        OFFSET 1`
// // //     );
// // //     const waitingTokens = waitingRes.rows;

// // //     res.json({ nowServing, nextToken, waitingTokens });
// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({ error: "Server error" });
// // //   }
// // // };
// // //today adding popup
// // const pool = require("../config/db");

// // // 🔹 Generate Token
// // exports.generateToken = async (req, res, io) => {
// //   try {
// //     const { service_type, priority } = req.body;

// //     if (!service_type) {
// //       return res.status(400).json({ error: "Service type required" });
// //     }

// //     const countRes = await pool.query("SELECT COUNT(*) FROM tokens");
// //     const tokenNumber = "T" + (parseInt(countRes.rows[0].count) + 1);

// //     const newToken = await pool.query(
// //       `INSERT INTO tokens (token_number, service_type, priority)
// //        VALUES ($1, $2, $3)
// //        RETURNING *`,
// //       [tokenNumber, service_type, priority || false]
// //     );

// //     // ✅ Existing queue update event
// //     io.emit("queueUpdated");

// //     // 🔔 NEW: Global Notification
// //     io.emit("global_notification", {
// //       message: `New Token Generated - ${newToken.rows[0].token_number}`
// //     });

// //     res.status(201).json(newToken.rows[0]);
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // };


// // // 🔹 Get Queue Status (all waiting tokens)
// // exports.getQueueStatus = async (req, res) => {
// //   try {
// //     const tokens = await pool.query(
// //       `SELECT * FROM tokens
// //        WHERE status='waiting'
// //        ORDER BY priority DESC, created_at ASC`
// //     );
// //     res.json(tokens.rows);
// //   } catch (error) {
// //     res.status(500).json({ error: "Server error" });
// //   }
// // };


// // // 🔹 Call Next Token
// // exports.callNextToken = async (req, res, io) => {
// //   console.log("Call Next hit");
// //   try {
// //     const nextRes = await pool.query(
// //       `SELECT * FROM tokens
// //        WHERE status='waiting'
// //        ORDER BY priority DESC, created_at ASC
// //        LIMIT 1`
// //     );

// //     const nextToken = nextRes.rows[0];
// //     console.log("Next Token from DB:", nextToken);

// //     if (!nextToken) return res.json({ message: "No tokens waiting" });

// //     await pool.query(
// //       `UPDATE tokens
// //        SET status='serving', served_at=NOW()
// //        WHERE id=$1`,
// //       [nextToken.id]
// //     );

// //     // ✅ Existing queue update event
// //     io.emit("queueUpdated");

// //     // 🔔 NEW: Global Notification
// //     io.emit("global_notification", {
// //       message: `Token ${nextToken.token_number} is now being served`
// //     });

// //     res.json(nextToken);
// //   } catch (error) {
// //     console.error("Call Next Token Error:", error);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // };


// // // 🔹 Complete Token
// // exports.completeToken = async (req, res, io) => {
// //   try {
// //     const { id } = req.params;

// //     // 🔎 Get token before updating (for notification message)
// //     const tokenRes = await pool.query(
// //       `SELECT token_number FROM tokens WHERE id=$1`,
// //       [id]
// //     );

// //     await pool.query(
// //       `UPDATE tokens
// //        SET status='completed'
// //        WHERE id=$1`,
// //       [id]
// //     );

// //     // ✅ Existing queue update event
// //     io.emit("queueUpdated");

// //     // 🔔 NEW: Global Notification
// //     if (tokenRes.rows[0]) {
// //       io.emit("global_notification", {
// //         message: `Token ${tokenRes.rows[0].token_number} marked as completed`
// //       });
// //     }

// //     res.json({ message: "Token completed" });
// //   } catch (error) {
// //     res.status(500).json({ error: "Server error" });
// //   }
// // };


// // // 🔹 Estimated Waiting Time for a specific token
// // exports.getTokenWaitingTime = async (req, res) => {
// //   try {
// //     const { tokenNumber } = req.params;

// //     const waitingRes = await pool.query(
// //       `SELECT * FROM tokens
// //        WHERE status='waiting'
// //        ORDER BY priority DESC, created_at ASC`
// //     );

// //     const waitingTokens = waitingRes.rows;
// //     const position = waitingTokens.findIndex(
// //       t => t.token_number === tokenNumber
// //     );

// //     if (position === -1) {
// //       return res.json({
// //         estimated_waiting_time: "Already serving or completed"
// //       });
// //     }

// //     const avgServiceTime = 5; // minutes per token
// //     const estimatedTime = (position + 1) * avgServiceTime;

// //     res.json({
// //       estimated_waiting_time: `${estimatedTime} minutes`
// //     });
// //   } catch (error) {
// //     console.error("Token Waiting Time Error:", error);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // };


// // // 🔹 Full Queue Info (for display/admin)
// // exports.getFullQueue = async (req, res) => {
// //   try {
// //     const servingRes = await pool.query(
// //       `SELECT * FROM tokens
// //        WHERE status='serving'
// //        ORDER BY served_at ASC
// //        LIMIT 1`
// //     );
// //     const nowServing = servingRes.rows[0] || null;

// //     const nextRes = await pool.query(
// //       `SELECT * FROM tokens
// //        WHERE status='waiting'
// //        ORDER BY priority DESC, created_at ASC
// //        LIMIT 1`
// //     );
// //     const nextToken = nextRes.rows[0] || null;

// //     const waitingRes = await pool.query(
// //       `SELECT * FROM tokens
// //        WHERE status='waiting'
// //        ORDER BY priority DESC, created_at ASC
// //        OFFSET 1`
// //     );
// //     const waitingTokens = waitingRes.rows;

// //     res.json({ nowServing, nextToken, waitingTokens });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ error: "Server error" });
// //   }
// // };
// //adding notification
// //working before
// const pool = require("../config/db");

// // 🔹 Helper function to store notification in DB and emit
// const sendNotification = async (io, message) => {
//   try {
//     // Store in DB
//     await pool.query(
//       `INSERT INTO notifications (message) VALUES ($1)`,
//       [message]
//     );

//     // Emit real-time notification
//     io.emit("global_notification", { message });
//   } catch (error) {
//     console.error(" DB Notification Error:", error);
//   }
// };

// // 🔹 Generate Token
// exports.generateToken = async (req, res, io) => {
//   try {
//     const { service_type, priority } = req.body;

//     if (!service_type) {
//       return res.status(400).json({ error: "Service type required" });
//     }

//     const countRes = await pool.query("SELECT COUNT(*) FROM tokens");
//     const tokenNumber = "T" + (parseInt(countRes.rows[0].count) + 1);

//     const newToken = await pool.query(
//       `INSERT INTO tokens (token_number, service_type, priority)
//        VALUES ($1, $2, $3)
//        RETURNING *`,
//       [tokenNumber, service_type, priority || false]
//     );

//     // ✅ Existing queue update event
//     io.emit("queueUpdated");

//     // 🔔 New: Store + Emit Notification
//     await sendNotification(io, `New Token Generated - ${newToken.rows[0].token_number}`);

//     res.status(201).json(newToken.rows[0]);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server error" });
//   }
// };

// // 🔹 Get Queue Status (all waiting tokens)
// exports.getQueueStatus = async (req, res) => {
//   try {
//     const tokens = await pool.query(
//       `SELECT * FROM tokens
//        WHERE status='waiting'
//        ORDER BY priority DESC, created_at ASC`
//     );
//     res.json(tokens.rows);
//   } catch (error) {
//     res.status(500).json({ error: "Server error" });
//   }
// };

// // 🔹 Call Next Token
// exports.callNextToken = async (req, res, io) => {
//   console.log("Call Next hit");
//   try {
//     const nextRes = await pool.query(
//       `SELECT * FROM tokens
//        WHERE status='waiting'
//        ORDER BY priority DESC, created_at ASC
//        LIMIT 1`
//     );

//     const nextToken = nextRes.rows[0];
//     console.log("Next Token from DB:", nextToken);

//     if (!nextToken) return res.json({ message: "No tokens waiting" });

//     await pool.query(
//       `UPDATE tokens
//        SET status='serving', served_at=NOW()
//        WHERE id=$1`,
//       [nextToken.id]
//     );

//     // ✅ Existing queue update event
//     io.emit("queueUpdated");

//     // 🔔 Store + Emit Notification
//     await sendNotification(io, `Token ${nextToken.token_number} is now being served`);

//     res.json(nextToken);
//   } catch (error) {
//     console.error("Call Next Token Error:", error);
//     res.status(500).json({ error: "Server error" });
//   }
// };

// // 🔹 Complete Token
// exports.completeToken = async (req, res, io) => {
//   try {
//     const { id } = req.params;

//     // 🔎 Get token before updating
//     const tokenRes = await pool.query(
//       `SELECT token_number FROM tokens WHERE id=$1`,
//       [id]
//     );

//     await pool.query(
//       `UPDATE tokens
//        SET status='completed'
//        WHERE id=$1`,
//       [id]
//     );

//     // ✅ Existing queue update event
//     io.emit("queueUpdated");

//     // 🔔 Store + Emit Notification
//     if (tokenRes.rows[0]) {
//       await sendNotification(io, `Token ${tokenRes.rows[0].token_number} marked as completed`);
//     }

//     res.json({ message: "Token completed" });
//   } catch (error) {
//     res.status(500).json({ error: "Server error" });
//   }
// };

// // 🔹 Estimated Waiting Time for a specific token
// exports.getTokenWaitingTime = async (req, res) => {
//   try {
//     const { tokenNumber } = req.params;

//     const waitingRes = await pool.query(
//       `SELECT * FROM tokens
//        WHERE status='waiting'
//        ORDER BY priority DESC, created_at ASC`
//     );

//     const waitingTokens = waitingRes.rows;
//     const position = waitingTokens.findIndex(
//       t => t.token_number === tokenNumber
//     );

//     if (position === -1) {
//       return res.json({
//         estimated_waiting_time: "Already serving or completed"
//       });
//     }

//     const avgServiceTime = 5; // minutes per token
//     const estimatedTime = (position + 1) * avgServiceTime;

//     res.json({
//       estimated_waiting_time: `${estimatedTime} minutes`
//     });
//   } catch (error) {
//     console.error("Token Waiting Time Error:", error);
//     res.status(500).json({ error: "Server error" });
//   }
// };

// // 🔹 Full Queue Info (for display/admin)
// exports.getFullQueue = async (req, res) => {
//   try {
//     const servingRes = await pool.query(
//       `SELECT * FROM tokens
//        WHERE status='serving'
//        ORDER BY served_at ASC
//        LIMIT 1`
//     );
//     const nowServing = servingRes.rows[0] || null;

//     const nextRes = await pool.query(
//       `SELECT * FROM tokens
//        WHERE status='waiting'
//        ORDER BY priority DESC, created_at ASC
//        LIMIT 1`
//     );
//     const nextToken = nextRes.rows[0] || null;

//     const waitingRes = await pool.query(
//       `SELECT * FROM tokens
//        WHERE status='waiting'
//        ORDER BY priority DESC, created_at ASC
//        OFFSET 1`
//     );
//     const waitingTokens = waitingRes.rows;

//     res.json({ nowServing, nextToken, waitingTokens });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server error" });
//   }
// };
//ew adding notifications in ad
const pool = require("../config/db");

// 🔹 Helper function to store notification in DB and emit
const sendNotification = async (io, message) => {
  try {
    // Store in DB
    await pool.query(
      `INSERT INTO notifications (message) VALUES ($1)`,
      [message]
    );

    // Emit real-time notification
    io.emit("global_notification", { message });
  } catch (error) {
    console.error("DB Notification Error:", error);
  }
};

// 🔹 Generate Token
exports.generateToken = async (req, res, io) => {
  try {
    const { service_type, priority } = req.body;

    if (!service_type) {
      return res.status(400).json({ error: "Service type required" });
    }

    const countRes = await pool.query("SELECT COUNT(*) FROM tokens");
    const tokenNumber = "T" + (parseInt(countRes.rows[0].count) + 1);

    const newToken = await pool.query(
      `INSERT INTO tokens (token_number, service_type, priority)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [tokenNumber, service_type, priority || false]
    );

    // ✅ Existing queue update event
    io.emit("queueUpdated");

    // 🔔 Store + Emit Notification//sending to toastify
    await sendNotification(io, `New Token Generated - ${newToken.rows[0].token_number}`);

    res.status(201).json(newToken.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get Queue Status
exports.getQueueStatus = async (req, res) => {
  try {
    const tokens = await pool.query(
      `SELECT * FROM tokens
       WHERE status='waiting'
       ORDER BY priority DESC, created_at ASC`
    );
    res.json(tokens.rows);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// 🔹 Call Next Token
exports.callNextToken = async (req, res, io) => {
  try {
    const nextRes = await pool.query(
      `SELECT * FROM tokens
       WHERE status='waiting'
       ORDER BY priority DESC, created_at ASC
       LIMIT 1`
    );

    const nextToken = nextRes.rows[0];

    if (!nextToken) return res.json({ message: "No tokens waiting" });

    await pool.query(
      `UPDATE tokens
       SET status='serving', served_at=NOW()
       WHERE id=$1`,
      [nextToken.id]
    );

    // ✅ Existing queue update
    io.emit("queueUpdated");

    // 🔔 Store + Emit Notification
    await sendNotification(io, `Token ${nextToken.token_number} is now being served`);

    res.json(nextToken);
  } catch (error) {
    console.error("Call Next Token Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// 🔹 Complete Token
exports.completeToken = async (req, res, io) => {
  try {
    const { id } = req.params;

    const tokenRes = await pool.query(
      `SELECT token_number FROM tokens WHERE id=$1`,
      [id]
    );

    await pool.query(
      `UPDATE tokens
       SET status='completed'
       WHERE id=$1`,
      [id]
    );

    // ✅ Existing queue update
    io.emit("queueUpdated");

    // 🔔 Store + Emit Notification
    if (tokenRes.rows[0]) {
      await sendNotification(io, `Token ${tokenRes.rows[0].token_number} marked as completed`);
    }

    res.json({ message: "Token completed" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// 🔹 Estimated Waiting Time
exports.getTokenWaitingTime = async (req, res) => {
  try {
    const { tokenNumber } = req.params;

    const waitingRes = await pool.query(
      `SELECT * FROM tokens
       WHERE status='waiting'
       ORDER BY priority DESC, created_at ASC`
    );

    const waitingTokens = waitingRes.rows;
    const position = waitingTokens.findIndex(t => t.token_number === tokenNumber);

    if (position === -1) {
      return res.json({ estimated_waiting_time: "Already serving or completed" });
    }

    const avgServiceTime = 5; // minutes per token
    const estimatedTime = (position + 1) * avgServiceTime;

    res.json({ estimated_waiting_time: `${estimatedTime} minutes` });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

// 🔹 Full Queue Info
exports.getFullQueue = async (req, res) => {
  try {
    const servingRes = await pool.query(
      `SELECT * FROM tokens
       WHERE status='serving'
       ORDER BY served_at ASC
       LIMIT 1`
    );
    const nowServing = servingRes.rows[0] || null;

    const nextRes = await pool.query(
      `SELECT * FROM tokens
       WHERE status='waiting'
       ORDER BY priority DESC, created_at ASC
       LIMIT 1`
    );
    const nextToken = nextRes.rows[0] || null;

    const waitingRes = await pool.query(
      `SELECT * FROM tokens
       WHERE status='waiting'
       ORDER BY priority DESC, created_at ASC
       OFFSET 1`
    );
    const waitingTokens = waitingRes.rows;

    res.json({ nowServing, nextToken, waitingTokens });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};