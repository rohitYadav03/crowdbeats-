"use client"

import { signIn } from "@/lib/auth-client"

export default function SignInButton(){
    return     <button className="border my-4 p-3 rounded-2xl cursor-pointer" onClick={ async() => await signIn.social({
      provider : "google",
      callbackURL : "/dashboard"
    }) }>Login with google </button>
}