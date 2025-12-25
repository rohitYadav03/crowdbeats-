"use client"
import { signOut, useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation";
import { useState } from "react";
import {v4 as uuidv4}  from "uuid"

export default function DashBoard(){
    const router = useRouter()
    const session = useSession(); // this check we should move to layout.tsx but it would be double so not doing the right now
 // NO i was worng here this useSession hook is for the user data which is currently loggedIn , not to proctedt the 
 // dashboard so we need to to proctet it inisde the layout.tsx which I have done by calling the auth.api.getSessin hook and passed the headers
   const [inputCode , setInputCode ] = useState("")
 if(!session){ 
        router.push("/")
 }

 const logoutFunction = async() => {
            const logout = await signOut();
console.log("logout : ", logout);
if(logout.data?.success){
  return  router.push("/")
} else{
    console.log("error ");
    return alert("Not working bro")
}
}

const createRoom = async () => {
const id = uuidv4();
const roomCode = id.slice(0,8);
const res = await fetch("http://localhost:3000/api/room/create", { method : "POST",
 body : JSON.stringify({
    roomCode,
    roomOwner : session.data?.user.id,
 })
});

const data = await res.json();
console.log(data);

if(res.ok){
  router.push(`/room/${roomCode}`)  
}else{
    return alert("Room not created bro")
}

}

const joinRoom = async () => {
    if(!inputCode || inputCode.length < 7){
        return alert("Enter a valid roomid1")
    }
    // we should check if the room Exist or not then if the room Exist
    // navigate to that roomId 
    const roomCheck = await fetch(`http://localhost:3000/api/room/${inputCode}`, {
        method : "GET"
    });
    if(!roomCheck.ok){
        return alert("Invalid roomId or Ended")
    }else {
        return router.push(`room/${inputCode}`)
    }
}

    return <div className="">
<div className="flex items-center justify-around">
       
        <h1>Hello from DashBoard</h1>
        <h3>{session.data?.user.name}</h3>
</div>

<button className="m-3 p-3 border rounded-lg" onClick={logoutFunction }>Logout</button>
<br />

<button onClick={createRoom} className="m-3 p-3 border rounded-lg">Create Room</button>
<br />
<br />

<input value={inputCode} onChange={(e) => setInputCode(e.target.value)} className="border p-2 rounded-2xl" placeholder="Room Code"/>

<button onClick={joinRoom} className="mx-4 border p-3 rounded-2xl">Join Room</button>

    </div>
}