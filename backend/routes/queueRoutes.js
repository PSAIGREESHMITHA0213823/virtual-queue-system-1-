// // // // // // // const express = require("express");
// // // // // // // const {
// // // // // // //   generateToken,
// // // // // // //   getQueueStatus,
// // // // // // //   callNextToken,
// // // // // // //   completeToken,
// // // // // // //   getEstimatedTime
// // // // // // // } = require("../controllers/queueController");

// // // // // // // module.exports = (io) => {
// // // // // // //   const router = express.Router();

// // // // // // //   router.post("/generate", (req, res) =>
// // // // // // //     generateToken(req, res, io)
// // // // // // //   );

// // // // // // //   router.get("/status", getQueueStatus);
// // // // // // //   router.get("/estimated-time", getEstimatedTime);

// // // // // // //   router.post("/call-next", (req, res) =>
// // // // // // //     callNextToken(req, res, io)
// // // // // // //   );

// // // // // // //   router.put("/complete/:id", (req, res) =>
// // // // // // //     completeToken(req, res, io)
// // // // // // //   );

// // // // // // //   return router;
// // // // // // // };
// // // // // // const express = require("express");
// // // // // // const {
// // // // // //   generateToken,
// // // // // //   getQueueStatus,
// // // // // //   callNextToken,
// // // // // //   completeToken,
// // // // // //   getEstimatedTime,
// // // // // //   getFullQueue
// // // // // // } = require("../controllers/queueController");

// // // // // // module.exports = (io) => {
// // // // // //   const router = express.Router();

// // // // // //   // Generate a new token
// // // // // //   router.post("/generate", (req, res) => generateToken(req, res, io));

// // // // // //   // Get waiting tokens
// // // // // //   router.get("/status", getQueueStatus);

// // // // // //   // Call next token (admin)
// // // // // //   router.post("/call-next", (req, res) => callNextToken(req, res, io));

// // // // // //   // Complete token (admin)
// // // // // //   router.put("/complete/:id", (req, res) => completeToken(req, res, io));

// // // // // //   // Get estimated waiting time
// // // // // //   router.get("/estimated-time", getEstimatedTime);

// // // // // //   // Get full queue info (display/admin)
// // // // // //   router.get("/full-queue", getFullQueue);
// // // // // //     // Get estimated waiting time for a specific token
// // // // // // router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);
// // // // // // //adding check no del
// // // // // //   return router;
// // // // // // };
// // // // // //es
// // // // // const express = require("express");
// // // // // const {
// // // // //   generateToken,
// // // // //   getQueueStatus,
// // // // //   callNextToken,
// // // // //   completeToken,
// // // // //   getEstimatedTime,
// // // // //   getFullQueue,
// // // // //   getTokenWaitingTime
// // // // // } = require("../controllers/queueController");

// // // // // module.exports = (io) => {
// // // // //   const router = express.Router();

// // // // //   // Generate a new token
// // // // //   router.post("/generate", (req, res) => generateToken(req, res, io));

// // // // //   // Get waiting tokens
// // // // //   router.get("/status", getQueueStatus);

// // // // //   // Call next token (admin)
// // // // //   router.post("/call-next", (req, res) => callNextToken(req, res, io));

// // // // //   // Complete token (admin)
// // // // //   router.put("/complete/:id", (req, res) => completeToken(req, res, io));

// // // // //   // Full queue info (display/admin)
// // // // //   router.get("/full-queue", getFullQueue);

// // // // //   // Estimated waiting time for a specific token (user page)
// // // // //   router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);

// // // // //   return router;
// // // // // };
// // // // //adding notifications in ad
// // // // const express = require("express");
// // // // const pool = require("../config/db");
// // // // const {
// // // //   generateToken,
// // // //   getQueueStatus,
// // // //   callNextToken,
// // // //   completeToken,
// // // //   getEstimatedTime,
// // // //   getFullQueue,
// // // //   getTokenWaitingTime,
// // // // } = require("../controllers/queueController");

// // // // module.exports = (io) => {
// // // //   const router = express.Router();

// // // //   // --------------------
// // // //   // TOKEN ROUTES
// // // //   // --------------------

// // // //   // Generate a new token
// // // //   router.post("/generate", (req, res) => generateToken(req, res, io));

// // // //   // Get waiting tokens
// // // //   router.get("/status", getQueueStatus);

// // // //   // Call next token (admin)
// // // //   router.post("/call-next", (req, res) => callNextToken(req, res, io));

// // // //   // Complete token (admin)
// // // //   router.put("/complete/:id", (req, res) => completeToken(req, res, io));

// // // //   // Full queue info (display/admin)
// // // //   router.get("/full-queue", getFullQueue);

// // // //   // Estimated waiting time for a specific token (user page)
// // // //   router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);

// // // //   // --------------------
// // // //   // NOTIFICATIONS ROUTES
// // // //   // --------------------

// // // //   // Fetch all notifications (for admin dashboard)
// // // //   router.get("/notifications", async (req, res) => {
// // // //     try {
// // // //       const result = await pool.query(
// // // //         `SELECT * FROM notifications ORDER BY created_at DESC`
// // // //       );
// // // //       res.json(result.rows);
// // // //     } catch (error) {
// // // //       console.error("Fetch Notifications Error:", error);
// // // //       res.status(500).json({ error: "Server error" });
// // // //     }
// // // //   });

// // // //   // Mark a notification as read
// // // //   router.put("/notifications/mark-read/:id", async (req, res) => {
// // // //     try {
// // // //       const { id } = req.params;
// // // //       await pool.query(
// // // //         `UPDATE notifications SET is_read=true WHERE id=$1`,
// // // //         [id]
// // // //       );
// // // //       res.json({ message: "Notification marked as read" });
// // // //     } catch (error) {
// // // //       console.error("Mark Read Error:", error);
// // // //       res.status(500).json({ error: "Server error" });
// // // //     }
// // // //   });

// // // //   return router;
// // // // };
// // // //ew adding notifications in ad
// // // const express = require("express");
// // // const pool = require("../config/db");
// // // const {
// // //   generateToken,
// // //   getQueueStatus,
// // //   callNextToken,
// // //   completeToken,
// // //   getEstimatedTime,
// // //   getFullQueue,
// // //   getTokenWaitingTime,
// // // } = require("../controllers/queueController");

// // // module.exports = (io) => {
// // //   const router = express.Router();

// // //   // --------------------
// // //   // TOKEN ROUTES
// // //   // --------------------
// // //   router.post("/generate", (req, res) => generateToken(req, res, io));
// // //   router.get("/status", getQueueStatus);
// // //   router.post("/call-next", (req, res) => callNextToken(req, res, io));
// // //   router.put("/complete/:id", (req, res) => completeToken(req, res, io));
// // //   router.get("/full-queue", getFullQueue);
// // //   router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);

// // //   // --------------------
// // //   // NOTIFICATIONS ROUTES
// // //   // --------------------
// // //   router.get("/notifications", async (req, res) => {
// // //     try {
// // //       const result = await pool.query(
// // //         `SELECT * FROM notifications ORDER BY created_at DESC`
// // //       );
// // //       res.json(result.rows);
// // //     } catch (error) {
// // //       console.error("Fetch Notifications Error:", error);
// // //       res.status(500).json({ error: "Server error" });
// // //     }
// // //   });

// // //   router.put("/notifications/mark-read/:id", async (req, res) => {
// // //     try {
// // //       const { id } = req.params;
// // //       await pool.query(
// // //         `UPDATE notifications SET is_read=true WHERE id=$1`,
// // //         [id]
// // //       );
// // //       res.json({ message: "Notification marked as read" });
// // //     } catch (error) {
// // //       console.error("Mark Read Error:", error);
// // //       res.status(500).json({ error: "Server error" });
// // //     }
// // //   });

// // //   return router;
// // // };
// // //adding analytics
// // const express = require("express");
// // const pool = require("../config/db");
// // const {
// //   generateToken,
// //   getQueueStatus,
// //   callNextToken,
// //   completeToken,
// //   getEstimatedTime,
// //   getFullQueue,
// //   getTokenWaitingTime,
// // } = require("../controllers/queueController");

// // module.exports = (io) => {
// //   const router = express.Router();

// //   // --------------------
// //   // TOKEN ROUTES
// //   // --------------------
// //   router.post("/generate", (req, res) => generateToken(req, res, io));
// //   router.get("/status", getQueueStatus);
// //   router.post("/call-next", (req, res) => callNextToken(req, res, io));
// //   router.put("/complete/:id", (req, res) => completeToken(req, res, io));
// //   router.get("/full-queue", getFullQueue);
// //   router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);

// //   // --------------------
// //   // NOTIFICATIONS ROUTES
// //   // --------------------
// //   router.get("/notifications", async (req, res) => {
// //     try {
// //       const result = await pool.query(
// //         `SELECT * FROM notifications ORDER BY created_at DESC`
// //       );
// //       res.json(result.rows);
// //     } catch (error) {
// //       console.error("Fetch Notifications Error:", error);
// //       res.status(500).json({ error: "Server error" });
// //     }
// //   });

// //   router.put("/notifications/mark-read/:id", async (req, res) => {
// //     try {
// //       const { id } = req.params;
// //       await pool.query(
// //         `UPDATE notifications SET is_read=true WHERE id=$1`,
// //         [id]
// //       );
// //       res.json({ message: "Notification marked as read" });
// //     } catch (error) {
// //       console.error("Mark Read Error:", error);
// //       res.status(500).json({ error: "Server error" });
// //     }
// //   });

// //   // --------------------
// //   // ANALYTICS ROUTE
// //   // --------------------
// //   router.get("/analytics", async (req, res) => {
// //     try {
// //       const result = await pool.query(
// //         `SELECT status, COUNT(*) as count
// //          FROM tokens
// //          GROUP BY status`
// //       );
// //       res.json(result.rows);
// //     } catch (error) {
// //       console.error("Analytics Fetch Error:", error);
// //       res.status(500).json({ error: "Server error" });
// //     }
// //   });

// //   return router;
// // // };
// const express = require("express");
// const pool = require("../config/db");
// const {
//   generateToken,
//   getQueueStatus,
//   callNextToken,
//   completeToken,
//   getEstimatedTime,
//   getFullQueue,
//   getTokenWaitingTime,
// } = require("../controllers/queueController");

// module.exports = (io) => {
//   const router = express.Router();

//   // --------------------
//   // TOKEN ROUTES
//   // --------------------
//   router.post("/generate", (req, res) => generateToken(req, res, io));
//   router.get("/status", getQueueStatus);
//   router.post("/call-next", (req, res) => callNextToken(req, res, io));
//   router.put("/complete/:id", (req, res) => completeToken(req, res, io));
//   router.get("/full-queue", getFullQueue);
//   router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);

//   // --------------------
//   // NOTIFICATIONS ROUTES
//   // --------------------
//   router.get("/notifications", async (req, res) => {
//     try {
//       const result = await pool.query(
//         `SELECT * FROM notifications ORDER BY created_at DESC`
//       );
//       res.json(result.rows);
//     } catch (error) {
//       console.error("Fetch Notifications Error:", error);
//       res.status(500).json({ error: "Server error" });
//     }
//   });

//   router.put("/notifications/mark-read/:id", async (req, res) => {
//     try {
//       const { id } = req.params;
//       await pool.query(
//         `UPDATE notifications SET is_read=true WHERE id=$1`,
//         [id]
//       );
//       res.json({ message: "Notification marked as read" });
//     } catch (error) {
//       console.error("Mark Read Error:", error);
//       res.status(500).json({ error: "Server error" });
//     }
//   });

//   // --------------------
//   // ANALYTICS ROUTE
//   // --------------------
//   // --------------------
// // ANALYTICS ROUTE
// // --------------------
// router.get("/analytics", async (req, res) => {
//   try {
//     // Tokens count by service type
//     const serviceRes = await pool.query(
//       `SELECT service_type, COUNT(*) as count
//        FROM tokens
//        GROUP BY service_type`
//     );

//     // Tokens count by status
//     const statusRes = await pool.query(
//       `SELECT status, COUNT(*) as count
//        FROM tokens
//        GROUP BY status`
//     );

//     res.json({
//       byServiceType: serviceRes.rows, // for Pie Chart
//       byStatus: statusRes.rows         // for Bar Chart
//     });
//   } catch (error) {
//     console.error("Fetch Analytics Error:", error);
//     res.status(500).json({ error: "Server error" });
//   }
// });
//   return router;
// };
//adding working all
const express = require("express");
const pool = require("../config/db");
const {
  generateToken,
  getQueueStatus,
  callNextToken,
  completeToken,
  getEstimatedTime,
  getFullQueue,
  getTokenWaitingTime,
} = require("../controllers/queueController");

module.exports = (io) => {
  const router = express.Router();

  // --------------------
  // TOKEN ROUTES
  // --------------------
  router.post("/generate", (req, res) => generateToken(req, res, io));
  router.get("/status", getQueueStatus);
  router.post("/call-next", (req, res) => callNextToken(req, res, io));
  router.put("/complete/:id", (req, res) => completeToken(req, res, io));
  router.get("/full-queue", getFullQueue);
  router.get("/token-waiting-time/:tokenNumber", getTokenWaitingTime);

  // --------------------
  // NOTIFICATIONS ROUTES
  // --------------------
  router.get("/notifications", async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT * FROM notifications ORDER BY created_at DESC`
      );
      res.json(result.rows);
    } catch (error) {
      console.error("Fetch Notifications Error:", error);
      res.status(500).json({ error: "Server error" });
    }
  });
// DELETE Notification
router.delete("/notifications/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM notifications WHERE id=$1",
      [id]
    );

    res.json({ message: "Notification deleted successfully" });
  } catch (error) {
    console.error("Delete Notification Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});
  router.put("/notifications/mark-read/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await pool.query(
        `UPDATE notifications SET is_read=true WHERE id=$1`,
        [id]
      );
      res.json({ message: "Notification marked as read" });
    } catch (error) {
      console.error("Mark Read Error:", error);
      res.status(500).json({ error: "Server error" });
    }
  });
// --------------------
// GLOBAL NOTIFICATION (Manual Broadcast)
// --------------------
router.post("/global-notification", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Store in DB
    const result = await pool.query(
      `INSERT INTO notifications (message)
       VALUES ($1)
       RETURNING *`,
      [message]
    );

    const newNotification = result.rows[0];

    // Emit globally
    io.emit("global_notification", newNotification);

    res.json({ message: "Global notification sent", data: newNotification });

  } catch (error) {
    console.error("Global Notification Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});
  // --------------------
  // ANALYTICS ROUTE
  // --------------------
  // --------------------
// ANALYTICS ROUTE
// --------------------
router.get("/analytics", async (req, res) => {
  try {
    // Tokens count by service type
    const serviceRes = await pool.query(
      `SELECT service_type, COUNT(*) as count
       FROM tokens
       GROUP BY service_type`
    );

    // Tokens count by status
    const statusRes = await pool.query(
      `SELECT status, COUNT(*) as count
       FROM tokens
       GROUP BY status`
    );

    res.json({
      byServiceType: serviceRes.rows, // for Pie Chart
      byStatus: statusRes.rows         // for Bar Chart
    });
  } catch (error) {
    console.error("Fetch Analytics Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});
// Get all completed tokens
router.get("/tokens/completed", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM tokens WHERE status='completed' ORDER BY completed_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Fetch Completed Tokens Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});
  return router;
};