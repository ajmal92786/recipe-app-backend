const mongoose = require("mongoose");
require("dotenv").config();

const mongoURI = process.env.MONGODB;

async function initializeDatabase() {
  try {
    const connection = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    if (connection) {
      console.log("Connected Successfully");
    }
  } catch (error) {
    console.error("Error connecting to MongoDB", error);
  }
}

module.exports = { initializeDatabase };
