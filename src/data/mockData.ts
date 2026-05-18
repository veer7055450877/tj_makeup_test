export const mockPortfolio = [
  { id: 1, title: 'Ethereal Bride', category: 'Bridal', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1200', description: 'Soft dewy skin with champagne accents.' },
  { id: 2, title: 'Vogue Editorial', category: 'Fashion', image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=1200', description: 'High-contrast bold aesthetics.' },
  { id: 3, title: 'Golden Hour Glam', category: 'Party', image: 'https://images.unsplash.com/photo-1457913547357-e970266e7bf8?auto=format&fit=crop&q=80&w=1200', description: 'Warm bronze tones for evening events.' },
  { id: 4, title: 'Minimalist Muse', category: 'Editorial', image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=1200', description: 'Clean, sophisticated beauty.' },
];

export const mockServices = [
  { id: 'bridal', title: 'Bridal Luxury', price: 'From $500', description: 'Complete wedding day transformation including trial.' },
  { id: 'hd-makeup', title: 'HD Editorial', price: 'From $350', description: 'Camera-ready makeup for high-definition shoots.' },
  { id: 'party', title: 'Celebration Glam', price: 'From $200', description: 'Sophisticated looks for your special events.' },
];

export const mockBookings = [
  { id: 1, client: 'Sophia Loren', service: 'Bridal Luxury', date: '2025-06-15', status: 'Confirmed', isUnread: true },
  { id: 2, client: 'Emma Watson', service: 'HD Editorial', date: '2025-05-20', status: 'Pending', isUnread: false },
  { id: 3, client: 'Julianne Moore', service: 'Bridal Luxury', date: '2025-07-10', status: 'Pending', isUnread: true },
];

export const mockNotifications = [
  { id: 1, type: 'booking', title: 'New Booking Request', message: 'Sophia Loren requested Bridal Luxury for June 15.', time: '2 mins ago', isRead: false },
  { id: 2, type: 'portfolio', title: 'Portfolio Milestone', message: "Your 'Ethereal Bride' look reached 500 views.", time: '1 hour ago', isRead: false },
  { id: 3, type: 'system', title: 'System Update', message: 'The studio management suite has been updated to v2.4.', time: '5 hours ago', isRead: true },
];
