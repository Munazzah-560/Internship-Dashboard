"use client";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { Calendar as CalendarIcon, Clock } from "lucide-react";

export default function Schedule() {
  const events = [
    { id: 1, title: "Google Technical Interview", date: "Feb 20, 2026", time: "10:00 AM", type: "Virtual" },
    { id: 2, title: "Portfolio Review - Meta", date: "Feb 22, 2026", time: "02:00 PM", type: "On-site" },
  ];

  return (
    <div className="flex bg-[#fbfcfd] min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64">
        <Navbar onSearch={() => {}} />
        <div className="p-8">
          <h1 className="text-3xl font-black text-slate-900 mb-8">Interview Schedule</h1>
          
          <div className="grid gap-4">
            {events.map(event => (
              <div key={event.id} className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center justify-between hover:scale-[1.01] transition-all">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
                    <CalendarIcon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-800">{event.title}</h3>
                    <div className="flex gap-4 text-sm text-slate-500 mt-1">
                      <span className="flex items-center gap-1"><Clock size={14}/> {event.time}</span>
                      <span>• {event.date}</span>
                    </div>
                  </div>
                </div>
                <button className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition">
                  Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}