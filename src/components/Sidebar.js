"use client"; // Client-side hooks use karne ke liye lazmi hai

import Link from "next/link";
import { usePathname } from "next/navigation"; // Taake pata chale kaunsa page open hai
import { 
  LayoutDashboard, 
  MessageSquare, 
  Calendar, 
  Settings, 
  LogOut 
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  // Navigation Links ka data
  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20}/>, path: "/" },
    { name: "Messages", icon: <MessageSquare size={20}/>, path: "/messages" },
    { name: "Schedule", icon: <Calendar size={20}/>, path: "/schedule" },
    { name: "Settings", icon: <Settings size={20}/>, path: "/settings" },
  ];

  // Logout Function
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      alert("Logout successful! Redirecting to home...");
      window.location.href = "/"; 
    }
  };

  return (
    <div className="w-64 bg-white h-screen border-r fixed left-0 top-0 p-6 flex flex-col z-50">
      {/* Logo Section */}
      <h2 className="text-2xl font-black text-blue-600 mb-10 px-4 italic tracking-tighter uppercase">
        Intern.
      </h2>
      
      {/* Navigation Menu */}
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => {
          // Check karein ke current path aur link path match ho rahe hain ya nahi
          const isActive = pathname === item.path;
          
          return (
            <Link 
              key={item.name} 
              href={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all font-bold group ${
                isActive 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                : "text-slate-400 hover:bg-slate-50 hover:text-blue-600"
              }`}
            >
              <span className={`${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600"}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout Section (Bottom) */}
      <div className="pt-6 border-t border-slate-50">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-50 w-full rounded-2xl transition-all font-bold group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          Logout
        </button>
      </div>
    </div>
  );
}