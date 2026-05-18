import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { dataService } from '../../lib/dataService';
import { Calendar, Filter, MoreVertical, CheckCircle, XCircle, Mail, Phone } from 'lucide-react';

export const AdminBookings = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [view, setView] = useState('List'); // List or Calendar

  useEffect(() => {
    dataService.getBookings().then(setBookings);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
      <header className="flex flex-col md:row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="font-serif text-4xl text-luxury-bronze">Appointments</h1>
          <p className="text-luxury-bronze/50 text-xs uppercase tracking-widest mt-2">Manage your schedule and client inquiries.</p>
        </div>
        <div className="flex bg-white border border-luxury-bronze/10 p-1 rounded-sm">
          <button 
            onClick={() => setView('List')}
            className={`px-6 py-2 text-[10px] uppercase tracking-widest transition-all ${view === 'List' ? 'bg-luxury-bronze text-white' : 'hover:bg-luxury-nude'}`}
          >
            List View
          </button>
          <button 
            onClick={() => setView('Calendar')}
            className={`px-6 py-2 text-[10px] uppercase tracking-widest transition-all ${view === 'Calendar' ? 'bg-luxury-bronze text-white' : 'hover:bg-luxury-nude'}`}
          >
            Calendar
          </button>
        </div>
      </header>

      {/* Booking List */}
      <div className="bg-white border border-luxury-bronze/5 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-luxury-bronze/5 flex justify-between items-center bg-luxury-nude/10">
          <div className="flex items-center space-x-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-luxury-bronze/60">Filter By:</span>
            <select className="bg-transparent text-[10px] uppercase tracking-widest outline-none border-b border-luxury-bronze/20 pb-1">
              <option>All Status</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">{bookings.length} Total Bookings</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-luxury-nude/30 text-[10px] uppercase tracking-widest text-luxury-bronze/40">
                <th className="p-6 font-medium">Client Info</th>
                <th className="p-6 font-medium">Service Type</th>
                <th className="p-6 font-medium">Date & Time</th>
                <th className="p-6 font-medium">Status</th>
                <th className="p-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-bronze/5">
              {bookings.map((booking) => (
                <tr key={booking.id} className="group hover:bg-luxury-nude/20 transition-all">
                  <td className="p-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-luxury-bronze">{booking.client}</span>
                      <div className="flex space-x-2 mt-1 opacity-40">
                        <Mail size={12} className="cursor-pointer hover:text-luxury-gold" />
                        <Phone size={12} className="cursor-pointer hover:text-luxury-gold" />
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-xs uppercase tracking-widest text-luxury-bronze/60">{booking.service}</span>
                  </td>
                  <td className="p-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-luxury-bronze">{booking.date}</span>
                      <span className="text-[10px] opacity-40">10:00 AM</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={`px-3 py-1 text-[8px] uppercase tracking-[0.2em] font-bold rounded-full ${
                      booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button title="Confirm" className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors">
                        <CheckCircle size={18} />
                      </button>
                      <button title="Cancel" className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors">
                        <XCircle size={18} />
                      </button>
                      <button title="More" className="p-2 text-luxury-bronze hover:bg-luxury-nude rounded-full transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
