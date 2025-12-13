const mongoose = require("mongoose");
//how to know db is connected or not

const connectToDatabase = () => {
  mongoose
    .connect(
      "mongodb+srv://mkmbittu_db_user:7E08CNrGsjB2FCJ1@cluster0.d7xbo9y.mongodb.net/School_Management_System",
      {
        serverSelectionTimeoutMS: 30000, // 30s timeout
        socketTimeoutMS: 45000,
        family: 4, // IPv4 only
        maxPoolSize: 10,
      }
    )

    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.error("Error connecting to MongoDB:", err);
    });
};

module.exports = connectToDatabase;
