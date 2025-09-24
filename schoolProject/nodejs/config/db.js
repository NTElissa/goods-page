import { connect } from "mongoose";

const connectDB = async () => {
  try {
    await connect("mongodb://localhost:27017/todoDB");
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed", err);
    process.exit(1);
  }
};

export default connectDB;
