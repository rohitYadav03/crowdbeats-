
import SignInButton from "@/components/SignInButton";
import { auth } from "@/lib/auth";
import { signIn } from "@/lib/auth-client";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async  function Home() {
  
  const session = await auth.api.getSession({
    headers : await headers()
  });

  if(session){
    redirect("/dashboard")
  }

  return (
   <div className="flex flex-col items-center justify-center h-screen font-extrabold text-2xl">
    <h1>Crowd Beats</h1>
    <SignInButton />
   </div>
  );
}
