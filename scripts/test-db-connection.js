// Lightweight script to test DB connection without starting the app
const connectDB = require("../config/database");

(async () => {
  try {
    await connectDB();
    console.log("DB connection test succeeded. Exiting.");
    process.exit(0);
  } catch (err) {
    console.error("DB connection test failed:", err?.message || err);
    process.exit(1);
  }
})();
