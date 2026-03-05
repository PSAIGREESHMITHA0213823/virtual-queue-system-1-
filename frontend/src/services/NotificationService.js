const pool = require("../config/db");

const createNotification = async (io, message) => {
  try {
    const result = await pool.query(
      `INSERT INTO notifications (message)
       VALUES ($1)
       RETURNING *`,
      [message]
    );

    const newNotification = result.rows[0];

    // Emit globally
    io.emit("global_notification", newNotification);

    return newNotification;
  } catch (error) {
    console.error("Global Notification Error:", error);
  }
};

module.exports = { createNotification };