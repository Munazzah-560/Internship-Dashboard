"use client";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Plus, X, Trash2, ExternalLink, Briefcase, CheckCircle, Clock } from "lucide-react";

export default function Home() {
  // --- STATES ---
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Main Data State
  const [internships, setInternships] = useState([]);

  // Form State for New Application
  const [newApp, setNewApp] = useState({ role: "", company: "", status: "Pending" });

  // --- LOCALSTORAGE LOGIC ---
  // 1. Load data from browser on first start
  useEffect(() => {
    const savedData = localStorage.getItem("intern_data");
    if (savedData) {
      setInternships(JSON.parse(savedData));
    } else {
      // Default data agar pehli baar khul raha ho
      setInternships([
        { id: 1, role: "Frontend Developer", company: "Google", status: "Selected", date: "28 Jan" },
        { id: 2, role: "UI/UX Designer", company: "Meta", status: "Pending", date: "25 Jan" }
      ]);
    }
    setIsLoaded(true);
  }, []);

  // 2. Save data whenever internships list changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("intern_data", JSON.stringify(internships));
    }
  }, [internships, isLoaded]);

  // --- FUNCTIONS ---
  const handleAdd = (e) => {
    e.preventDefault();
    if(!newApp.role || !newApp.company) return alert("Please fill all fields");
    
    const entry = { 
      ...newApp, 
      id: Date.now(), 
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) 
    };
    
    setInternships([entry, ...internships]);
    setIsModalOpen(false); 
    setNewApp({ role: "", company: "", status: "Pending" }); 
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      setInternships(internships.filter(item => item.id !== id));
    }
  };

  // --- SEARCH FILTER ---
  const filteredData = internships.filter(item => 
    item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Hydration fix (important for Next.js)
  if (!isLoaded) return null;

  return (
    <div className="flex bg-[#fbfcfd] min-h-screen font-sans">
      <Sidebar />
      
      <main className="flex-1 ml-64">
        {/* Pass search function to Navbar */}
        <Navbar onSearch={(val) => setSearchTerm(val)} />
        
        <div className="p-8 max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">InternFlow Dashboard</h1>
              <p className="text-slate-500 mt-1">Track your professional journey in one place.</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 font-bold"
            >
              <Plus size={20} strokeWidth={3} /> Add New
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
             <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Briefcase size={24}/></div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Applied</p>
                  <h3 className="text-2xl font-black text-slate-800">{internships.length}</h3>
                </div>
             </div>
             <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Clock size={24}/></div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Pending</p>
                  <h3 className="text-2xl font-black text-slate-800">{internships.filter(i => i.status === 'Pending').length}</h3>
                </div>
             </div>
             <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl"><CheckCircle size={24}/></div>
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Selected</p>
                  <h3 className="text-2xl font-black text-slate-800">{internships.filter(i => i.status === 'Selected').length}</h3>
                </div>
             </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Company & Role</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/30 transition-all group">
                      <td className="px-8 py-5">
                        <div className="font-bold text-slate-800 text-lg leading-tight">{item.role}</div>
                        <div className="text-sm text-slate-400 font-medium">{item.company} • {item.date}</div>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-tighter
                          ${item.status === 'Selected' ? 'bg-green-50 text-green-600' : 
                            item.status === 'Pending' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.status === 'Selected' ? 'bg-green-500' : item.status === 'Pending' ? 'bg-blue-500' : 'bg-red-500'}`}></span>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="p-24 text-center">
                      <div className="text-slate-300 font-medium text-lg italic">No applications found matching your search.</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* --- ADD APPLICATION MODAL --- */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-6">
            <div className="bg-white p-10 rounded-[40px] w-full max-w-md shadow-2xl relative border border-white/20">
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 transition-all"
              >
                <X size={28} />
              </button>
              
              <h2 className="text-3xl font-black text-slate-900 mb-2">New Entry</h2>
              <p className="text-slate-500 mb-8 font-medium">Add your latest internship application.</p>
              
              <form onSubmit={handleAdd} className="space-y-6">
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Job Role</label>
                  <input 
                    required
                    placeholder="e.g. Backend Developer"
                    className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-100 rounded-[20px] focus:bg-white outline-none transition-all font-semibold"
                    onChange={(e) => setNewApp({...newApp, role: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Company</label>
                  <input 
                    required
                    placeholder="e.g. Tesla"
                    className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-100 rounded-[20px] focus:bg-white outline-none transition-all font-semibold"
                    onChange={(e) => setNewApp({...newApp, company: e.target.value})}
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white p-5 rounded-[24px] font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-[0.98] mt-4"
                >
                  Save Application
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
