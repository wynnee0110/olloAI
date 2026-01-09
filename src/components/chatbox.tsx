
import TypewriterPlaceholder from "./typewriter";


function Chatbox() {    


    return (
        <div className="z-10 mt-20 bg-black opacity-90 backdrop-blur-2xl bg-white/20 rounded-4xl p-4 w-[700px]">
            <div className="text-white">
            <TypewriterPlaceholder/>
         </div>
            <div className="flex flex-column justify-between">
            <button
                className="w-24 bg-white text-black rounded-md"
            >
                + AI Tool
            </button>
             <button
                className="w-16 bg-white text-black rounded-xl"
                
            >
                Send
            </button>
            </div>
        </div>

    );
}

export default Chatbox;