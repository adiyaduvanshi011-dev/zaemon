"use client";

import { useState, useEffect } from "react";
import { type Creator } from "@/lib/dataStore";
import { Plus, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [editingCreator, setEditingCreator] = useState<Partial<Creator> | null>(null);

  const fetchCreators = async () => {
    const res = await fetch('/api/creators');
    const data = await res.json();
    setCreators(data);
  };

  useEffect(() => {
    fetchCreators();
  }, []);

  const handleSave = async () => {
    if (!editingCreator?.id || !editingCreator?.name) return;
    
    const res = await fetch('/api/creators', {
      method: 'POST',
      body: JSON.stringify(editingCreator)
    });
    
    if (res.ok) {
      setEditingCreator(null);
      fetchCreators();
    }
  };

  const handleAddNew = () => {
    setEditingCreator({
      id: "new-creator-" + Date.now(),
      name: "",
      username: "@",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=new",
      banner: "",
      category: "",
      accentColor: "#ffffff",
      description: "",
      biography: "You are a fan-made persona...",
      youtubeLink: ""
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto flex gap-8">
        
        {/* Sidebar List */}
        <div className="w-1/3 bg-[#111] rounded-2xl p-6 border border-white/10 h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold">Creators</h1>
            <button onClick={handleAddNew} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
              <Plus size={18} />
            </button>
          </div>
          
          <div className="space-y-3">
            {creators.map(c => (
              <button 
                key={c.id} 
                onClick={() => setEditingCreator(c)}
                className={`w-full text-left p-4 rounded-xl border transition ${
                  editingCreator?.id === c.id ? 'bg-white/10 border-white/20' : 'border-white/5 hover:bg-white/5'
                }`}
              >
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-white/50">{c.category}</div>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
             <Link href="/" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition">
                <ArrowLeft size={16} /> Back to App
             </Link>
          </div>
        </div>

        {/* Edit Form */}
        <div className="w-2/3 bg-[#111] rounded-2xl p-8 border border-white/10 h-[calc(100vh-4rem)] overflow-y-auto">
          {!editingCreator ? (
            <div className="h-full flex items-center justify-center text-white/30">
              Select a creator to edit or add a new one.
            </div>
          ) : (
            <div className="space-y-6 max-w-2xl">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Edit Creator</h2>
                <button 
                  onClick={handleSave} 
                  className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-medium hover:bg-white/90 transition"
                >
                  <Save size={18} /> Save
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-white/50 uppercase tracking-wider">Name</label>
                  <input 
                    type="text" 
                    value={editingCreator.name || ''} 
                    onChange={e => setEditingCreator({...editingCreator, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-white/50 uppercase tracking-wider">ID (slug)</label>
                  <input 
                    type="text" 
                    value={editingCreator.id || ''} 
                    onChange={e => setEditingCreator({...editingCreator, id: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-white/50 uppercase tracking-wider">Avatar URL</label>
                  <input 
                    type="text" 
                    value={editingCreator.avatar || ''} 
                    onChange={e => setEditingCreator({...editingCreator, avatar: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-white/50 uppercase tracking-wider">Category</label>
                  <input 
                    type="text" 
                    value={editingCreator.category || ''} 
                    onChange={e => setEditingCreator({...editingCreator, category: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider">Accent Color</label>
                <div className="flex gap-4 items-center">
                  <input 
                    type="color" 
                    value={editingCreator.accentColor?.startsWith('#') ? editingCreator.accentColor : '#8b5cf6'} 
                    onChange={e => setEditingCreator({...editingCreator, accentColor: e.target.value})}
                    className="w-12 h-12 bg-transparent rounded cursor-pointer"
                  />
                  <input 
                    type="text" 
                    value={editingCreator.accentColor || ''} 
                    onChange={e => setEditingCreator({...editingCreator, accentColor: e.target.value})}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                    placeholder="e.g. violet or #8b5cf6"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider">Description (Short)</label>
                <input 
                  type="text" 
                  value={editingCreator.description || ''} 
                  onChange={e => setEditingCreator({...editingCreator, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider">YouTube Channel Link (Optional)</label>
                <input 
                  type="text" 
                  value={editingCreator.youtubeLink || ''} 
                  onChange={e => setEditingCreator({...editingCreator, youtubeLink: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30"
                  placeholder="e.g. https://youtube.com/@mkbhd"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider">Biography / System Prompt</label>
                <textarea 
                  value={editingCreator.biography || ''} 
                  onChange={e => setEditingCreator({...editingCreator, biography: e.target.value})}
                  className="w-full h-48 bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-white/30 resize-none font-mono text-sm leading-relaxed"
                  placeholder="You are a fan-made persona..."
                />
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
