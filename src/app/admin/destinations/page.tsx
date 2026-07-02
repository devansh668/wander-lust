'use client';
import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function DestinationsAdmin() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({ name: '', location: '', description: '', price: 0, rating: 4.5, image: '', featured: false });

  const fetchDestinations = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/destinations`);
      const data = await res.json();
      if (data.success) setDestinations(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const url = editingId 
      ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/destinations/${editingId}`
      : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/destinations`;
      
    try {
      const res = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsModalOpen(false);
        fetchDestinations();
      } else {
        alert('Failed to save');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this destination?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/destinations/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchDestinations();
    } catch (err) {
      console.error(err);
    }
  };

  const openAdd = () => {
    setFormData({ name: '', location: '', description: '', price: 0, rating: 4.5, image: '', featured: false });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEdit = (dest: any) => {
    setFormData({ name: dest.name, location: dest.location, description: dest.description, price: dest.price, rating: dest.rating, image: dest.image, featured: dest.featured });
    setEditingId(dest._id);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display font-black text-3xl">Manage Destinations</h1>
        <button onClick={openAdd} className="bg-brand-primary text-white px-4 py-2 rounded-xl flex items-center gap-2 font-bold hover:bg-brand-secondary transition shadow-sm">
          <Plus className="w-4 h-4" /> Add Destination
        </button>
      </div>

      {loading ? (
        <p>Loading destinations...</p>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="p-4 font-bold text-slate-700">Image</th>
                <th className="p-4 font-bold text-slate-700">Name</th>
                <th className="p-4 font-bold text-slate-700">Location</th>
                <th className="p-4 font-bold text-slate-700">Price</th>
                <th className="p-4 font-bold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((dest) => (
                <tr key={dest._id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                  <td className="p-4">
                    <img src={dest.image} alt={dest.name} className="w-16 h-12 object-cover rounded-lg" />
                  </td>
                  <td className="p-4 font-bold">{dest.name}</td>
                  <td className="p-4 text-slate-500">{dest.location}</td>
                  <td className="p-4 text-brand-primary font-bold">${dest.price}</td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => openEdit(dest)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(dest._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
              {destinations.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">No destinations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-card my-8">
            <h2 className="font-display font-black text-2xl mb-6">{editingId ? 'Edit Destination' : 'Add Destination'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">Name</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Location</label>
                  <input type="text" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 border rounded-xl h-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">Price ($)</label>
                  <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Rating</label>
                  <input type="number" step="0.1" required value={formData.rating} onChange={e => setFormData({...formData, rating: Number(e.target.value)})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Image URL</label>
                <input type="text" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="/images/..." />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="featured" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="w-4 h-4" />
                <label htmlFor="featured" className="text-sm font-bold text-slate-700">Featured (Show on Homepage)</label>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-brand-primary hover:bg-brand-secondary text-white rounded-xl font-bold transition shadow-sm">Save Destination</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
