// Weekly hours for La Colibrí Café
// Days: 0=Sunday, 1=Monday, ..., 6=Saturday

export const HOURS = {
  0: { open: '08:00', close: '21:00', label: 'Domingo' },
  1: { open: '07:30', close: '21:00', label: 'Lunes' },
  2: { open: '07:30', close: '21:00', label: 'Martes' },
  3: { open: '07:30', close: '21:00', label: 'Miércoles' },
  4: { open: '07:30', close: '21:00', label: 'Jueves', quieter: true },
  5: { open: '07:30', close: '21:00', label: 'Viernes' },
  6: { open: '08:00', close: '21:00', label: 'Sábado' },
};

// Popular times (0-100 scale, per hour from 7am to 9pm)
export const POPULAR_TIMES = {
  0: [20, 30, 45, 60, 55, 50, 45, 40, 35, 30, 25, 20, 15, 10],  // Sunday
  1: [40, 55, 65, 60, 50, 45, 50, 65, 75, 70, 55, 40, 25, 15],  // Monday
  2: [40, 55, 65, 60, 50, 45, 50, 65, 75, 70, 55, 40, 25, 15],  // Tuesday
  3: [40, 55, 65, 60, 50, 45, 50, 65, 75, 70, 55, 40, 25, 15],  // Wednesday
  4: [25, 35, 45, 40, 35, 30, 35, 45, 55, 50, 40, 30, 20, 10],  // Thursday (quieter)
  5: [45, 60, 70, 65, 55, 50, 55, 70, 85, 90, 80, 65, 45, 20],  // Friday
  6: [30, 45, 60, 70, 75, 70, 65, 70, 80, 75, 60, 45, 30, 15],  // Saturday
};

export const CAFE_INFO = {
  name: 'La Colibrí Café',
  address: 'Av. Julio César Tello 799, Lince 15073, Lima, Peru',
  phone: '+51 908 844 385',
  phoneDisplay: '+51 908 844 385',
  email: 'hola@lacolibricafe.pe',
  instagram: 'https://www.instagram.com/lacolibricafe',
  googleMaps: 'https://maps.google.com/?q=Av.+Julio+C%C3%A9sar+Tello+799,+Lince+15073,+Lima,+Peru',
  googleReview: 'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsdiY1GsFbo',
  rating: 4.8,
  reviewCount: 182,
  priceRange: 'S/20–40',
};
