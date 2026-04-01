import React from 'react';
import '../index.css';

const guideSections = [
  {
    category: 'Air Conditioning',
    title: 'Mastering Your Cooling',
    desc: 'Proper maintenance can extend AC life by up to 10 years and lower bills by 20%.',
    cards: [
      {
        img: 'https://images.unsplash.com/photo-1598413344600-41076f7a61db?w=600&q=80&fit=crop',
        tag: 'Maintenance',
        title: 'The 15-Day Filter Rule',
        desc: 'Dust in Bangalore builds up faster than you think. Cleaning filters every 15 days prevents the compressor from overworking and improves air quality instantly.',
        link: '/contact',
        linkText: 'Need a deep clean? →',
      },
      {
        img: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=600&q=80&fit=crop',
        tag: 'Energy Saving',
        title: 'The Perfect 24°C Balance',
        desc: 
          
"Setting your AC to 18°C doesn't cool faster; it just keeps the compressor running longer. 24°C is the human comfort sweet spot and saves maximum energy.",
        link: '/contact',
        linkText: 'Check AC efficiency →',
      },
      {
        img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80&fit=crop',
        tag: 'Hardware',
        title: 'Clear the Outdoor Unit',
        desc: 'Ensure the outdoor unit (ODU) has at least 2 feet of clear space around it. Blocking the fan prevents heat dissipation and can cause unit shutdown.',
        link: '/contact',
        linkText: 'Relocate unit →',
      },
    ],
  },
  {
    category: 'Washing Machines',
    title: 'Fabrics & Machines Health',
    desc: 'Avoid common mistakes that lead to drum damage and expensive motor repairs.',
    cards: [
      {
        img: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=600&q=80&fit=crop',
        tag: 'Longevity',
        title: 'Monthly Drum Descale',
        desc: 'Hard water in areas like Whitefield and HSR causes white scale buildup. Use a descaler monthly to keep the heating element and drum surface clean.',
        link: '/contact',
        linkText: 'Book professional descale →',
      },
      {
        img: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600&q=80&fit=crop',
        tag: 'Operation',
        title: 
"Don't Overload the Drum",
        desc: "A full drum puts extreme pressure on the motor and belt. Always leave a hand's gap between the clothes and the top of the drum for proper washing.",
        link: '/contact',
        linkText: 'Noise inspection →',
      },
      {
        img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=80&fit=crop',
        tag: 'Smart Use',
        title: 'Right Detergent, Right Amount',
        desc: "Using too much soap causes 'suds error' and damages the PCB. Use only Front-Load liquid for Front-Loaders and Top-Load for those specific machines.",
        link: '/contact',
        linkText: 'Repair PCB issues →',
      },
    ],
  },
  {
    category: 'Refrigeration',
    title: 'Keeping It Cool & Fresh',
    desc: 'Proper airflow is the secret to a long-lasting compressor.',
    cards: [
      {
        img: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80&fit=crop',
        tag: 'Hardware',
        title: 'Vacuum the Coils',
        desc: 'The black coils at the back (or bottom) of your fridge release heat. Vacuuming them twice a year prevents the compressor from burning out due to heat.',
        link: '/contact',
        linkText: 'Compressor checkup →',
      },
      {
        img: 'https://images.unsplash.com/photo-1571175439180-dd94655ecbc2?w=600&q=80&fit=crop',
        tag: 'Efficiency',
        title: 'The Paper Test for Gaskets',
        desc: 'Close a paper in the fridge door. If it slides out easily, your rubber gasket is leaking air. This makes your fridge work 3x harder to stay cool.',
        link: '/contact',
        linkText: 'Replace door seals →',
      },
      {
        img: 'https://images.unsplash.com/photo-1590756306583-0570a27329fb?w=600&q=80&fit=crop',
        tag: 'Storage',
        title: 'Organization Matters',
        desc: "Don't block the air vents inside the fridge. Cold air needs to circulate. Overcrowding blocks the sensors and leads to uneven cooling.",
        link: '/contact',
        linkText: 'Cooling troubleshooting →',
      },
    ],
  },
];

const CareGuide = () => {
  return (
    <main className="care-guide-page">
      {/* Banner */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content text-center">
            <h1 className="hero-title">The Care Guide</h1>
            <p className="hero-desc services-hero-desc">
              Self-Care For Appliances<br />Expert advice to keep your home running smoothly and efficiently.
            </p>
          </div>
        </div>
      </section>



      {/* Guide Sections */}
      {guideSections.map((section, idx) => (
        <section className="guide-sec" key={section.category} style={{background: idx === 1 ? '#fff' : 'transparent'}}>
          <div className="sec-head rv">
            <div className="lbl">Category: {section.category}</div>
            <h2 className="h2">{section.title}</h2>
            <p className="body">{section.desc}</p>
          </div>
          <div className="guide-grid">
            {section.cards.map(card => (
              <div className="guide-card rv" key={card.title}>
                <img src={card.img} alt={card.title} className="gc-img" />
                <div className="gc-txt">
                  <span className="gc-tag">{card.tag}</span>
                  <h3 className="gc-ttl">{card.title}</h3>
                  <p className="gc-desc">{card.desc}</p>
                  <a href={card.link} className="gc-btn">{card.linkText}</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* CTA Section (same as services page) */}
      <section className="final-cta-section container block-margin-top pb-5">
        <div className="cta-card-premium">
          <div className="cta-card-content">
            <h2 className="text-white mb-3">Ready to Book a Service?</h2>
            <p className="text-white mb-4">Choose your required service and get quick technician support with warranty-backed work.</p>
            <div className="cta-buttons">
              <a href="/book" className="btn btn-white lg">Schedule Visit Now</a>
              <div className="trust-badges-cta">
                <div className="cta-badge">2hr Arrival</div>
                <div className="cta-badge">30 Day Warranty</div>
                <div className="cta-badge">Best Prices</div>
              </div>
            </div>
          </div>
          <div className="cta-card-decoration"></div>
        </div>
      </section>
    </main>
  );
};

export default CareGuide;
