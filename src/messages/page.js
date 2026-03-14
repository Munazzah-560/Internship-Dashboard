"use client";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { Send } from "lucide-react";

export default function Messages() {
  const chats = [
    { id: 1, name: "Google Recruiter", msg: "When can you join?", time: "10:30 AM", active: true },
    { id: 2, name: "Meta HR", msg: "Interview scheduled for Monday", time: "Yesterday", active: false },
  ];

  return (
    <div className="flex bg-[#fbfcfd] min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64">
        <Navbar onSearch={() => {}} />
        <div className="p-8 h-[calc(100vh-80px)] flex flex-col">
          <h1 className="text-3xl font-black text-slate-900 mb-6">Messages</h1>
          
          <div className="flex-1 bg-white rounded-[32px] shadow-sm border border-slate-100 flex overflow-hidden">
            {/* Chat List */}
            <div className="w-80 border-r border-slate-50 p-4">
              {chats.map(chat => (
                <div key={chat.id} className={`p-4 rounded-2xl mb-2 cursor-pointer transition-all ${chat.active ? 'bg-blue-50 border border-blue-100' : 'hover:bg-slate-50'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-800">{chat.name}</span>
                    <span className="text-[10px] text-slate-400">{chat.time}</span>
                  </div>
                  <p className="text-sm text-slate-500 truncate">{chat.msg}</p>
                </div>
              ))}
            </div>

            {/* Chat Window */}
            <div className="flex-1 flex flex-col bg-slate-50/30 p-6">
              <div className="flex-1 flex items-center justify-center text-slate-400 italic">
                Select a conversation to start chatting
              </div>
              <div className="mt-auto flex gap-4">
                <input placeholder="Type a message..." className="flex-1 p-4 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-100" />
                <button className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}