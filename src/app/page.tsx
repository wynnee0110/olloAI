import Image from "next/image";
import { RetroGrid } from "@/components/ui/shadcn-io/retro-grid";
import Header from "@/components/header";
import Chatbox from "@/components/chatbox";


export default function Home() {
  return (

    <div className="flex w-full">
      <Header/>
    <div className="relative flex h-[100vh] w-full flex-col items-center justify-start overflow-hidden ">
      <span className="mt-20 pointer-events-none z-10 whitespace-pre-wrap bg-gradient-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-7xl font-bold leading-none tracking-tighter text-transparent">
        OLLO AI
      </span>
      <span>
        <p className="text-2xl text-white">What do you want to do today?</p>
      </span>
      
        <Chatbox/>
      
      <RetroGrid />
    </div>
    </div>
  );
}
