import { User } from "@/models/user";
import { NextResponse } from "next/server";

export async function GET(request, {params}) {
     const userId = params.userId;
     const user = await User.findById(userId)
     return NextResponse.json(user)
}

export async function DELETE(request, { params }) {
    const userId = params.userId;
    try {
        await User.deleteOne({
            _id: userId
        })
        return NextResponse.json({
            msg: `User ${userId} deleted!`,
            success: true
        });
    } catch (error) {
        return NextResponse.json({
            msg: "Failed to Delete User!",
            status: false
        })
    }
}

export async function PUT(request, { params }) {
    const userId = params.userId;
    const { name, email, password, about, profileURL } = await request.json();

    try {
        const user = await User.findById(userId);
        user.name = name;
        user.about = about;
        user.password = password;
        user.about = about;
        user.profileURL = profileURL;

        const updatedUser = await user.save()

        return NextResponse.json(updatedUser, {
            msg: `User updated!`,
            success: true
        });
    } catch(error) {
        return NextResponse.json({
            msg: "Failed to Update User!",
            status: false
        })
    }
}