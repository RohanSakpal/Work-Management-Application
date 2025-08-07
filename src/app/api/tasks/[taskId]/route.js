import { NextResponse } from "next/server";
import { Task } from "@/models/task";
import { getResponseMsg } from "@/helper/responseMsg";

export async function GET(request, { params }) {
    const { taskId } = params;
    try {
        const task = await Task.findById(taskId);
        if (!task) {
            return NextResponse.json({
                msg: "Task not found!",
                success: false
            }, {
                status: 404
            });
        }
        return NextResponse.json(task);
    } catch (error) {
        return getResponseMsg("Error in getting task!", 500, false);
    }
}

export async function PUT(request, { params }) {
    const { taskId } = params;
    const { title, content, status } = await request.json();
    try {
        const updatedTask = await Task.findByIdAndUpdate(taskId, {
            title,
            content,
            status
        }, { new: true });

        if (!updatedTask) {
            return NextResponse.json({
                msg: "Task not found!",
                success: false
            }, {
                status: 404
            });
        }

        return NextResponse.json(updatedTask);
    } catch (error) {
        return getResponseMsg("Error in updating task!", 500, false);
    }
}

export async function DELETE(request, { params }) {
    const { taskId } = params;
    try {
        const deletedTask = await Task.findByIdAndDelete(taskId);
        if (!deletedTask) {
            return NextResponse.json({
                msg: "Task not found!",
                success: false
            }, {
                status: 404
            });
        }
        return NextResponse.json({
            msg: "Task deleted successfully!",
            success: true
        });
    } catch (error) {
        return getResponseMsg("Error in deleting task!", 500, false);
    }
}