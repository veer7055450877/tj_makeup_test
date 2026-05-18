import { isProduction, supabase } from './supabase';
import * as mock from '../data/mockData';

export const dataService = {
  async getPortfolio() {
    if (!isProduction) return mock.mockPortfolio;
    const { data, error } = await supabase.from('portfolio').select('*');
    if (error) throw error;
    return data;
  },

  async getServices() {
    if (!isProduction) return mock.mockServices;
    const { data, error } = await supabase.from('services').select('*');
    if (error) throw error;
    return data;
  },

  async getBookings() {
    if (!isProduction) return mock.mockBookings;
    const { data, error } = await supabase.from('bookings').select('*');
    if (error) throw error;
    return data;
  },

  async getNotifications() {
    if (!isProduction) return mock.mockNotifications;
    const { data, error } = await supabase.from('notifications').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async searchGlobal(query: string) {
    const q = query.toLowerCase();
    if (!isProduction) {
      const bookings = mock.mockBookings.filter(b => b.client.toLowerCase().includes(q) || b.service.toLowerCase().includes(q));
      const portfolio = mock.mockPortfolio.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      const services = mock.mockServices.filter(s => s.title.toLowerCase().includes(q));
      return { bookings, portfolio, services };
    }
    // Production Supabase search logic would go here
    return { bookings: [], portfolio: [], services: [] };
  }
};
