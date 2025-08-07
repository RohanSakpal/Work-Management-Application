import { NextResponse } from "next/server";
import { Task } from "@/models/task";
import { getResponseMsg } from "@/helper/responseMsg";
import jwt from "jsonwebtoken";

export async function GET() {
    try {
        const tasks = await Task.find();
        return NextResponse.json(tasks);
    } catch(error) {
        return getResponseMsg("Error in geeting tasks!!", 404, false)
    }
}

export async function POST(request) {
    const authToken = request.cookies.get("authToken")?.value;
    const data = jwt.verify(authToken, process.env.JWT_KEY);

    const {title, content, userId, status} = await request.json();
    try {
        const task = new Task({
            title,
            content,
            userId: data._id,
            status
        });

        const createdTask = await task.save();

        return NextResponse.json(createdTask, {
            status: 201,
        })
    } catch(error) {
        return NextResponse.json({
            msg: "Failed to create task!",
            status: false
        })
    }
}