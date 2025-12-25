import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod"

interface RoomBody {
    roomCode : string,
    roomOwner :  string
}
const roomObj = z.object({
    roomCode : z.string("Enter a valid roomId"),
    roomOwner : z.string("Enter valid UserId ")
})

export async function POST (req : NextRequest){
const body : RoomBody  = await req.json();

try {
    const actualBody = roomObj.parse(body);
    console.log("body : ", actualBody);
    
    const createdRoom = await prisma.room.create({
        data : {
            roomCode : actualBody.roomCode,
            roomOwner : actualBody.roomOwner
        }
    })

    return NextResponse.json({
     message : "Room created successfully" ,
    } , { status : 201})

} catch (error) {
    if(error instanceof z.ZodError){
        return  NextResponse.json({
    error  : error.issues
    } , { status : 400})
    }
    console.log("error : ", error);
     return NextResponse.json({
     message : "Error in creating room" ,
    } , { status : 400})
}


    
}