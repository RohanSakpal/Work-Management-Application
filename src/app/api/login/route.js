import { User } from "@/models/user";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectDb } from "@/helper/db";

export async function POST(request) {
    const {email, password} = await request.json();
    try {
        await connectDb();
        const user = await User.findOne({
            email: email
        });
        if(user === null) {
            return NextResponse.json({
                msg: "User not found!",
                status: false
            }, {
                status: 404
            });
        } 

       const matched = bcrypt.compareSync(password, user.password);
        if(!matched) {
             return NextResponse.json({
                msg: "Password does not match!",
                status: false
            }, {
                status: 404
            });
        }

        const token = jwt.sign({
            _id: user._id,
            name: user.name,
        }, process.env.JWT_KEY);
        
        const response = NextResponse.json({
            msg: "User logged in successfully!",
            status: true,
        });

        response.cookies.set("authToken", token, {
            expiresIn: "1d",
            httpOnly: true,
        });

        return response;

    } catch (error) {
        return NextResponse.json({
            msg: "Failed to login!",
            status: false
        }, {
            status: 500
        });
    }
}