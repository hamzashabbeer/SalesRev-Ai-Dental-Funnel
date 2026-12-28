import { useState, useEffect } from 'react';

const CALENDAR_ID = 'PLG00EEmlWlPN8cvz9zD';
const CALENDAR_URL = `https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`;
const MIN_HEIGHT = 747;

// Reads the calendar's height out of the different message formats GoHighLevel sends
function readHeight(data) {
  if (Array.isArray(data)) return Number(data[1]?.height);
  if (data && typeof data === 'object') return Number(data.height ?? data.data?.height);
  return NaN;
}

export default function BookingCalendar({ search = '' }) {
  const [height, setHeight] = useState(MIN_HEIGHT);
  const [isReady, setIsReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const url = `${CALENDAR_URL}${search}`;

  useEffect(() => {
    const scriptId = 'leadconnector-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.src = 'https://link.msgsndr.com/js/form_embed.js';
      script.id = scriptId;
      script.async = true;
      document.body.appendChild(script);
    }

    // Offer a direct link if the calendar is slow or blocked
    const slowTimer = setTimeout(() => setShowFallback(true), 8000);

    const applyHeight = (h) => {
      if (h >= 400 && h < 3500) setHeight(Math.max(h, MIN_HEIGHT));
    };

    // Runs in the capture phase, before form_embed.js sees the message. When a required field is
    // missed, GoHighLevel sends 'scrollTo', which would jump the page and push the heading and
    // labels off-screen. Those are blocked; height updates are kept.
    const handleMessage = (e) => {
      let data = e.data;

      if (typeof data === 'string') {
        if (data.startsWith('[iFrameSizer]')) {
          // Format: [iFrameSizer]iframeId:height:width:type
          const [, h, , type] = data.slice(13).split(':');
          if (type === 'scrollTo' || type === 'scrollToOffset') {
            e.stopImmediatePropagation();
          } else if (type !== 'close') {
            applyHeight(parseInt(h, 10));
          }
          return;
        }
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }

      if (data?.action === 'scrollTo' || data?.type === 'scrollTo') {
        e.stopImmediatePropagation();
        return;
      }

      // Sent once the calendar has actually been drawn
      if (Array.isArray(data) && data[0] === 'highlevel.setHeight') {
        clearTimeout(slowTimer);
        setIsReady(true);
        setShowFallback(false);
      }
      applyHeight(readHeight(data));
    };

    window.addEventListener('message', handleMessage, true);
    return () => {
      clearTimeout(slowTimer);
      window.removeEventListener('message', handleMessage, true);
    };
  }, []);

  // If the ready message never comes, uncover the calendar anyway and keep the link
  const handleLoad = () => {
    setTimeout(() => {
      setIsReady((ready) => {
        if (!ready) setShowFallback(true);
        return true;
      });
    }, 5000);
  };

  return (
    <div className="booking-calendar">
      <div className="booking-calendar-frame" style={{ minHeight: `${height}px` }}>
        {!isReady && (
          <div className="booking-calendar-loader" role="status">
            <span className="booking-calendar-spinner" aria-hidden="true"></span>
            Loading available times…
          </div>
        )}
        <iframe
          src={url}
          allow="payment"
          style={{ height: `${height}px` }}
          id={`${CALENDAR_ID}_1788601376850`}
          title="Salerev AI dental demo booking calendar"
          onLoad={handleLoad}
        />
      </div>
      {showFallback && (
        <p className="booking-calendar-fallback">
          Calendar not showing? <a href={url} target="_blank" rel="noopener noreferrer">Open the booking page</a>
        </p>
      )}
    </div>
  );
}
