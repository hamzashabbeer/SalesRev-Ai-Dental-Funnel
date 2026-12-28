import BookingCalendar from './BookingCalendar';

export default function FinalCTA() {
  return (
    <section className="section-cta" id="final-cta">
      <div className="container">
        <div className="cta-billboard">
          <div className="cta-content" style={{ width: '100%' }}>
            <div className="cta-eyebrow">Ready To Start?</div>
            <h2 className="cta-heading">Book Your <span>Free Demo</span></h2>
            <p className="cta-description">
              Fill out the calendar below to schedule your appointment. <br />
              <b>See exactly how we can transform your practice.</b>
            </p>

            <BookingCalendar />

            <div className="cta-guarantee" style={{ marginTop: '2rem' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Zero obligation. Just a 30-minute system walkthrough.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
