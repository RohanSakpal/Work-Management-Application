import { connectDb } from "@/helper/db";
import { User } from "@/models/user";
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs";

connectDb();
export async function GET() {
    let users = [];

    try {
        users = await User.find().select("-password");
    } catch(error) {
        return NextResponse.json({
            msg: "Failed to Get Users!",
            status: false
        })
    }

    return NextResponse.json(users);
}

export async function POST(request) {
    const { name, email, password, about, profileURL } = await request.json();
    const user = new User({
        name, email, password, about, profileURL
    });
    try {
        user.password = await bcrypt.hashSync(user.password, parseInt(process.env.BCRYPT_SALT) || 10);
        console.log("User Password Hash: ", user.password);
        const createdUser = await user.save();
        const response = NextResponse.json(
            user,
            {
                status: 201
            });
        return response;
    } catch (error) {
        return NextResponse.json({
            msg: "Failed to create User!",
            status: false
        })
    }

}