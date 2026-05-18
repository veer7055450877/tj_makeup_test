import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { dataService } from '../../lib/dataService';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  DollarSign,
  ArrowUpRight,
  Clock,
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const AdminOverview = () => {
  const [stats] = useState([
    { label: 'Studio Revenue', value: '$24,500', icon: DollarSign, trend: '+12.5%', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Active Bookings', value: '18', icon: Calendar, trend: '+5 new', color: 'text-luxury-gold', bg: 'bg-luxury-gold/5' },
    { label: 'Client Inquiries', value: '12', icon: Clock, trend: '8 pending', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Collective', value: '450', icon: Users, trend: '+24 MTD', color: 'text-purple-600', bg: 'bg-purple-50' },
  ]);

  const [recentBookings, setRecentBookings] = useState<any[]>([]);

  useEffect(() => {
    dataService.getBookings().then(setRecentBookings);
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="font-serif text-5xl text-luxury-bronze mb-2">Studio Pulse</h1>
          <p className="text-luxury-bronze/40 text-[10px] uppercase tracking-[0.4em]">Real-time performance analytics</p>
        </div>
        <div className="flex space-x-4">
          <button className="px-8 py-4 bg-white border border-luxury-bronze/10 text-[10px] uppercase tracking-widest hover:bg-luxury-nude transition-all shadow-sm">Export Data</button>
          <button className="px-8 py-4 bg-luxury-charcoal text-luxury-nude text-[10px] uppercase tracking-widest hover:bg-luxury-gold transition-all shadow-xl">New Booking</button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 border border-luxury-bronze/5 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-8">
              <div className={`p-4 rounded-sm ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon size={24} />
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-bold ${stat.color} flex items-center justify-end`}>
                  {stat.trend} <ArrowUpRight size={12} className="ml-1" />
                </span>
                <span className="text-[8px] uppercase tracking-widest opacity-30">vs last month</span>
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-luxury-bronze/40 block mb-2">{stat.label}</span>
            <p className="font-serif text-4xl text-luxury-bronze">{stat.value}</p>
            
            <div className="absolute bottom-0 left-0 w-full h-1 bg-luxury-gold/10 group-hover:bg-luxury-gold transition-colors duration-500" />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white border border-luxury-bronze/5 shadow-sm rounded-sm overflow-hidden">
          <div className="p-10 border-b border-luxury-bronze/5 flex justify-between items-center bg-luxury-cream/10">
            <div>
              <h3 className="font-serif text-2xl text-luxury-bronze">Recent Appointments</h3>
              <p className="text-[8px] uppercase tracking-widest opacity-40 mt-1">Latest client interactions</p>
            </div>
            <button className="text-[10px] uppercase tracking-widest text-luxury-gold hover:underline flex items-center">
              View Schedule <ChevronRight size={14} className="ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-luxury-nude/20 text-[10px] uppercase tracking-widest text-luxury-bronze/40">
                  <th className="p-8 font-medium">Client Identity</th>
                  <th className="p-8 font-medium">Artistry Service</th>
                  <th className="p-8 font-medium">Scheduled Date</th>
                  <th className="p-8 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-bronze/5">
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="text-sm text-luxury-bronze/80 hover:bg-luxury-nude/10 transition-colors cursor-pointer group">
                    <td className="p-8">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-luxury-nude flex items-center justify-center font-serif text-luxury-bronze text-xs relative">
                          {booking.client.charAt(0)}
                          {booking.isUnread && <span className="absolute top-0 right-0 w-2 h-2 bg-luxury-gold rounded-full border border-white" />}
                        </div>
                        <span className={`text-luxury-bronze group-hover:text-luxury-gold transition-colors ${booking.isUnread ? 'font-bold' : ''}`}>{booking.client}</span>
                      </div>
                    </td>
                    <td className="p-8">
                      <span className="text-xs uppercase tracking-widest opacity-60">{booking.service}</span>
                    </td>
                    <td className="p-8 text-xs opacity-40 font-mono tracking-tighter">{booking.date}</td>
                    <td className="p-8">
                      <span className={`px-4 py-1.5 text-[8px] uppercase tracking-[0.2em] font-bold rounded-full ${
                        booking.status === 'Confirmed' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="space-y-8">
          <div className="bg-luxury-charcoal text-luxury-nude p-10 shadow-2xl relative overflow-hidden group rounded-sm">
            <TrendingUp className="absolute -right-6 -bottom-6 text-white/5 w-40 h-40 group-hover:scale-110 transition-transform duration-1000" />
            <h4 className="font-serif text-3xl mb-4 relative z-10">Studio <br /><span className="italic text-luxury-gold">Insight</span></h4>
            <p className="text-sm opacity-60 mb-10 leading-relaxed relative z-10">Your "Bridal Luxury" package has seen a 40% increase in inquiries this week. We recommend updating your portfolio with recent wedding visuals.</p>
            <button className="flex items-center text-[10px] uppercase tracking-[0.3em] text-luxury-gold hover:pl-4 transition-all relative z-10 group">
              Explore Analytics <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={14} />
            </button>
          </div>

          <div className="bg-white border border-luxury-bronze/5 p-10 shadow-sm rounded-sm">
            <h4 className="font-serif text-xl text-luxury-bronze mb-8">Studio Calendar</h4>
            <div className="space-y-8">
              {[
                { title: 'Paris Masterclass', date: 'Nov 15', type: 'Academy', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=100' },
                { title: 'Vogue Editorial', date: 'Oct 28', type: 'Fashion', img: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=100' },
              ].map((event) => (
                <div key={event.title} className="flex items-center space-x-6 group cursor-pointer">
                  <div className="w-14 h-14 overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-500">
                    <img src={event.img} className="w-full h-full object-cover" alt={event.title} />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-[10px] font-bold uppercase tracking-widest text-luxury-bronze group-hover:text-luxury-gold transition-colors">{event.title}</h5>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[8px] uppercase tracking-widest opacity-40">{event.type}</span>
                      <span className="text-[8px] font-mono opacity-40">{event.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 border border-luxury-bronze/10 text-[10px] uppercase tracking-widest hover:bg-luxury-nude transition-all">
              Full Calendar
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
