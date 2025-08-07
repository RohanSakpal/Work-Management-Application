import { NextResponse } from "next/server"

export const getResponseMsg=(message, statusCode, successStatus) => {
    return NextResponse.json({
        msg: message,
        success: successStatus
    }, {
        status: statusCode
    })
}