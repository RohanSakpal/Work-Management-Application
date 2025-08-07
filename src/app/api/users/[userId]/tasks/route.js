import { NextResponse } from "next/server";
import { Task } from "@/models/task";
import { getResponseMsg } from "@/helper/responseMsg";

export async function GET(request, { params }) {
    const { userId } = params;
    try {
        const tasks = await Task.find({
            userId: userId,
        });
        if (!tasks) {
            return NextResponse.json({
                msg: "Task not found!",
                success: false
            }, {
                status: 404
            });
        }
        return NextResponse.json(tasks);
    } catch (error) {
        return getResponseMsg("Error in getting task!", 500, false);
    }
}