import mongoose from "mongoose";
import { User } from "../models/user"

export const connectDb = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.MONGO_DB_URL, {
            dbName: "work_manager",
        });
    } catch (error) {
        console.error(error);
    }
};
