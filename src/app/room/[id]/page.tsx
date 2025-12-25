import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

export default async function Room({ params } : {params : Promise<{ id : string}>}){
 let role = "viwer";
    const {id} = await params;
    // using the rsc , could have created api if need but just for now used react server component
    const roomDetails = await prisma.room.findFirst({
        where : {
            roomCode : id
        }
    })
    const currentUser = await auth.api.getSession({
        headers : await headers()
    })
    if (roomDetails?.roomOwner === currentUser?.user.id) {
      role ="host"  
    }
 return <div>
<h1>Hii,{id}</h1>
{
    role ==="host" ? <h1>Render host compoent</h1> : "Render the viwer componet"
}
    </div>
}