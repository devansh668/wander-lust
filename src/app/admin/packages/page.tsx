'use client';
import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function PackagesAdmin() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({ title: '', duration: '', price: 0, rating: 4.5, image: '' });

  const fetchPackages = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/packages`);
      const data = await res.json();
      if (data.success) setPackages(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const url = editingId 
      ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/packages/${editingId}`
      : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/packages`;
      
    try {
      const res = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsModalOpen(false);
        fetchPackages();
      } else {
        alert('Failed to save');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this package?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/packages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchPackages();
    } catch (err) {
      console.error(err);
    }
  };

  const openAdd = () => {
    setFormData({ title: '', duration: '', price: 0, rating: 4.5, image: '' });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEdit = (pkg: any) => {
    setFormData({ title: pkg.title, duration: pkg.duration, price: pkg.price, rating: pkg.rating, image: pkg.image });
    setEditingId(pkg._id);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display font-black text-3xl">Manage Packages</h1>
        <button onClick={openAdd} className="bg-brand-primary text-white px-4 py-2 rounded-xl flex items-center gap-2 font-bold hover:bg-brand-secondary transition shadow-sm">
          <Plus className="w-4 h-4" /> Add Package
        </button>
      </div>

      {loading ? (
        <p>Loading packages...</p>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="p-4 font-bold text-slate-700">Image</th>
                <th className="p-4 font-bold text-slate-700">Title</th>
                <th className="p-4 font-bold text-slate-700">Price</th>
                <th className="p-4 font-bold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg._id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50">
                  <td className="p-4">
                    <img src={pkg.image} alt={pkg.title} className="w-16 h-12 object-cover rounded-lg" />
                  </td>
                  <td className="p-4 font-bold">{pkg.title}</td>
                  <td className="p-4 text-brand-primary font-bold">${pkg.price}</td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => openEdit(pkg)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(pkg._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
              {packages.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">No packages found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-card">
            <h2 className="font-display font-black text-2xl mb-6">{editingId ? 'Edit Package' : 'Add Package'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Title</label>
                <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-2 border rounded-xl" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">Duration</label>
                  <input type="text" required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. 5N/6D" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Price ($)</label>
                  <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">Rating</label>
                  <input type="number" step="0.1" required value={formData.rating} onChange={e => setFormData({...formData, rating: Number(e.target.value)})} className="w-full px-4 py-2 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Image URL</label>
                  <input type="text" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="/images/..." />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold transition">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-brand-primary hover:bg-brand-secondary text-white rounded-xl font-bold transition shadow-sm">Save Package</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
