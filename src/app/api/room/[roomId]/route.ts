import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req : NextRequest, { params} : {params : Promise<{roomId : string}>}){

const {roomId} = await params;

// now we have got the roomId we need to chekc if the room with this id exist or not

const validRoom = await prisma.room.findFirst({
    where : {
        roomCode : roomId,
        isActive : true
    }
});

if(!validRoom){
    return NextResponse.json({
        message : "Room not found or has Ended, Enter the correct roomId"
    }, {status : 404})
}else{
    return NextResponse.json({
    message : `room found `
} , { status : 200})
}

}
