"use client";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

export default function Settings() {
  return (
    <div className="flex bg-[#fbfcfd] min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64">
        <Navbar onSearch={() => {}} />
        <div className="p-8">
          <h1 className="text-3xl font-black text-slate-900 mb-6">Settings</h1>
          <p className="text-slate-500">Profile and account settings go here.</p>
        </div>
      </main>
    </div>
  );
}