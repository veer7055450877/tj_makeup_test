import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { dataService } from '../../lib/dataService';
import { LayoutDashboard, Users, Calendar, Image as ImageIcon, Settings, LogOut } from 'lucide-react';

export const AdminDashboard = () => {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    dataService.getBookings().then(setBookings);
  }, []);

  return (
    <div className="min-h-screen bg-luxury-nude flex">
      {/* Sidebar */}
      <aside className="w-64 bg-luxury-bronze text-luxury-nude p-8 hidden lg:flex flex-col">
        <h2 className="font-serif text-2xl uppercase mb-12">TJ Admin</h2>
        <nav className="space-y-6 flex-1">
          {[
            { icon: LayoutDashboard, label: 'Overview' },
            { icon: Calendar, label: 'Bookings' },
            { icon: ImageIcon, label: 'Portfolio' },
            { icon: Users, label: 'Clients' },
            { icon: Settings, label: 'Settings' },
          ].map((item) => (
            <a key={item.label} href="#" className="flex items-center space-x-4 text-sm uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
              <item.icon size={18} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <button className="flex items-center space-x-4 text-sm uppercase tracking-widest opacity-60 hover:opacity-100">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="font-serif text-4xl text-luxury-bronze">Dashboard</h1>
            <p className="text-luxury-bronze/60 text-xs uppercase tracking-widest mt-2">Welcome back, TJ</p>
          </div>
          <div className="flex space-x-4">
            <button className="bg-luxury-bronze text-luxury-nude px-6 py-2 text-xs uppercase tracking-widest">New Booking</button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: 'Total Bookings', value: '124' },
            { label: 'Pending Requests', value: '8' },
            { label: 'Revenue (MTD)', value: '$12,450' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-8 border border-luxury-bronze/10">
              <span className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">{stat.label}</span>
              <p className="font-serif text-3xl text-luxury-bronze mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white border border-luxury-bronze/10 overflow-hidden">
          <div className="p-6 border-b border-luxury-bronze/10 flex justify-between items-center">
            <h3 className="font-serif text-xl text-luxury-bronze">Recent Inquiries</h3>
            <button className="text-[10px] uppercase tracking-widest text-luxury-bronze/60">View All</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-luxury-nude/30 text-[10px] uppercase tracking-widest text-luxury-bronze/40">
                <th className="p-6 font-medium">Client</th>
                <th className="p-6 font-medium">Service</th>
                <th className="p-6 font-medium">Date</th>
                <th className="p-6 font-medium">Status</th>
                <th className="p-6 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-bronze/5">
              {bookings.map((booking) => (
                <tr key={booking.id} className="text-sm text-luxury-bronze/80">
                  <td className="p-6">{booking.client}</td>
                  <td className="p-6">{booking.service}</td>
                  <td className="p-6">{booking.date}</td>
                  <td className="p-6">
                    <span className={`px-3 py-1 text-[10px] uppercase tracking-widest rounded-full ${
                      booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="p-6">
                    <button className="text-luxury-gold hover:underline">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
