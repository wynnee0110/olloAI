"use client";

export default

function Header() {
    return (
        <header className="w-full backdrop-blur-md dark:bg-black/50 p-4 shadow-md fixed top-0 left-0 z-10">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <h1 className="text-sm font-bold text-white dark:text-gray-100">
                    AI Chatbot
                </h1>
                <div className="flex space-x-6">
                <a href="#" className="text-sm text-white">
                    Login
                </a>
                <a className="text-sm text-white">Guide</a>
                </div>
            </div>
        </header>
    );
}