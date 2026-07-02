'use client';
import React from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="font-display font-black text-3xl mb-2">Welcome to Admin Dashboard</h1>
      <p className="text-slate-500 mb-8">Manage your travel agency content seamlessly.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-lg mb-2">Destinations</h3>
          <p className="text-sm text-slate-500 mb-4">Manage the destinations that appear in your grid.</p>
          <Link href="/admin/destinations" className="text-brand-primary font-bold text-sm">Manage Destinations &rarr;</Link>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-lg mb-2">Packages</h3>
          <p className="text-sm text-slate-500 mb-4">Manage the scrolling packages on the home screen.</p>
          <Link href="/admin/packages" className="text-brand-primary font-bold text-sm">Manage Packages &rarr;</Link>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-lg mb-2">Site Content</h3>
          <p className="text-sm text-slate-500 mb-4">Update the hero headline and subtitle text.</p>
          <Link href="/admin/sections" className="text-brand-primary font-bold text-sm">Manage Content &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
