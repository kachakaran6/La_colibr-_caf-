import { useState, useEffect } from 'react';
import { HOURS, CAFE_INFO } from '../data/hours';

/**
 * Returns real-time open/closed status based on local Peruvian time (UTC-5)
 */
export function useOpenStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    function computeStatus() {
      // Get Lima time (UTC-5)
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Lima' }));
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentMinutes = hours * 60 + minutes;

      const todayHours = HOURS[day];
      const [openH, openM] = todayHours.open.split(':').map(Number);
      const [closeH, closeM] = todayHours.close.split(':').map(Number);
      const openMinutes = openH * 60 + openM;
      const closeMinutes = closeH * 60 + closeM;

      const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

      // Find next open time
      let nextOpenDay = (day + 1) % 7;
      const nextDayHours = HOURS[nextOpenDay];

      setStatus({
        isOpen,
        todayLabel: todayHours.label,
        closeTime: todayHours.close,
        openTime: todayHours.open,
        nextOpenDay: nextDayHours.label,
        nextOpenTime: nextDayHours.open,
        isQuieter: todayHours.quieter || false,
        rating: CAFE_INFO.rating,
        reviewCount: CAFE_INFO.reviewCount,
      });
    }

    computeStatus();
    // Re-check every minute
    const interval = setInterval(computeStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return status;
}
