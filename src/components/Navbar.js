"use client";
import { useState } from "react";
import { Search, Bell, UserCircle } from "lucide-react";

export default function Navbar({ onSearch }) {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <nav className="h-20 bg-white border-b px-8 flex justify-between items-center sticky top-0 z-40">
      {/* Search Bar */}
      <div className="relative w-96 font-medium">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          onChange={(e) => onSearch(e.target.value)}
          type="text" 
          placeholder="Quick search..." 
          className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500/10 transition-all outline-none text-slate-700"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* Bell Icon with Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowNotif(!showNotif)}
            className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-600 transition-all relative"
          >
            <Bell size={22} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-100 shadow-2xl rounded-[24px] p-4 animate-in slide-in-from-top-2 duration-200">
              <h4 className="font-bold text-slate-800 mb-3 px-2">Notifications</h4>
              <div className="space-y-2">
                <div className="p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-all border-l-4 border-blue-500">
                  <p className="text-sm font-bold text-slate-800">Google Interview</p>
                  <p className="text-xs text-slate-500">Scheduled for tomorrow at 10 AM</p>
                </div>
                <div className="p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-all">
                  <p className="text-sm font-bold text-slate-800">New Message</p>
                  <p className="text-xs text-slate-500">Meta recruiter sent you a message</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-slate-800">Munazzah</p>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">Developer</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
            M
          </div>
        </div>
      </div>
    </nav>
  );
}