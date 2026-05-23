import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/brand-data-transformation";

export async function connectDB() {
	await mongoose.connect(MONGODB_URI);
	console.log(`[DB] connected: ${MONGODB_URI}`);
}

export async function closeDB() {
	await mongoose.disconnect();
	console.log("[DB] closed");
}
