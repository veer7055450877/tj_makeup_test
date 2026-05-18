import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Phone } from 'lucide-react';

export const AdminTeam = () => {
  const team = [
    { id: 1, name: 'TJ', role: 'Lead Artist', email: 'tj@artistry.com' },
    { id: 2, name: 'Sarah L.', role: 'Senior Stylist', email: 'sarah@artistry.com' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-luxury-bronze">Team Collective</h2>
        <button className="flex items-center space-x-2 bg-luxury-bronze text-white px-6 py-3 text-[10px] uppercase tracking-widest hover:bg-luxury-gold transition-all">
          <UserPlus size={14} />
          <span>Add Member</span>
        </button>
      </div>

      <div className="bg-white border border-luxury-bronze/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-luxury-nude/30 text-[10px] uppercase tracking-widest text-luxury-bronze/40">
            <tr>
              <th className="p-6">Member</th>
              <th className="p-6">Role</th>
              <th className="p-6">Contact</th>
              <th className="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-luxury-bronze/5">
            {team.map((member) => (
              <tr key={member.id} className="text-sm text-luxury-bronze/80">
                <td className="p-6 font-bold">{member.name}</td>
                <td className="p-6">{member.role}</td>
                <td className="p-6">
                  <div className="flex space-x-3 opacity-40">
                    <Mail size={14} className="hover:text-luxury-gold cursor-pointer" />
                    <Phone size={14} className="hover:text-luxury-gold cursor-pointer" />
                  </div>
                </td>
                <td className="p-6 text-right">
                  <button className="text-luxury-gold text-[10px] uppercase tracking-widest hover:underline">Edit Profile</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
