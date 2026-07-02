'use client';
import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';

export default function SiteContentAdmin() {
  const [heroData, setHeroData] = useState({ title: '', subtitle: '', imageUrl: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/content/hero`);
        const data = await res.json();
        if (data.success && data.data) {
          setHeroData(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/content/hero`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(heroData),
      });
      if (res.ok) {
        alert('Hero section updated successfully!');
      } else {
        alert('Failed to update content');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display font-black text-3xl">Manage Site Content</h1>
        <p className="text-slate-500">Update global sections of the website.</p>
      </div>

      {loading ? (
        <p>Loading content...</p>
      ) : (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 max-w-2xl">
          <h2 className="font-display font-black text-xl mb-6">Hero Section</h2>
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Headline</label>
              <input 
                type="text" 
                required 
                value={heroData.title} 
                onChange={e => setHeroData({...heroData, title: e.target.value})} 
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition outline-none" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Subtitle</label>
              <textarea 
                required 
                value={heroData.subtitle} 
                onChange={e => setHeroData({...heroData, subtitle: e.target.value})} 
                className="w-full px-4 py-3 border border-slate-200 rounded-xl h-24 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition outline-none" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Background Image URL</label>
              <input 
                type="text" 
                required 
                value={heroData.imageUrl} 
                onChange={e => setHeroData({...heroData, imageUrl: e.target.value})} 
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition outline-none" 
              />
            </div>
            
            {heroData.imageUrl && (
              <div className="mt-2">
                <p className="text-sm font-bold mb-2 text-slate-500">Image Preview:</p>
                <img src={heroData.imageUrl} alt="Hero preview" className="w-full h-48 object-cover rounded-xl border border-slate-200" />
              </div>
            )}
            
            <button 
              type="submit" 
              disabled={saving}
              className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-secondary transition shadow-sm flex items-center gap-2 disabled:opacity-70"
            >
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Hero Section'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
