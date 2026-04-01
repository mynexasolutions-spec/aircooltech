import React from 'react';
import '../index.css';

const team = [
  {
    name: 'Sandeep Kumar',
    role: 'Founder & Director',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=480&q=80&fit=crop',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Operations',
    img: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=480&q=80&fit=crop',
  },
  {
    name: 'Vikram Rao',
    role: 'Technical Lead',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=480&q=80&fit=crop',
  },
  {
    name: 'Kavitha Pillai',
    role: 'CS Manager',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=480&q=80&fit=crop',
  },
];

const values = [
  {
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2923216?w=400&h=300&q=80&fit=crop',
    title: 'Unmatched Trust',
    desc: 'Background-verified and certified technicians you can feel safe with.',
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&q=80&fit=crop',
    title: 'Precision Service',
    desc: 'Factory-trained engineers diagnostic tools for zero-error fixing.',
  },
  {
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&q=80&fit=crop',
    title: 'Rapid Response',
    desc: 'A 2-hour response guarantee across all 30+ service areas.',
  },
];

const About = () => (
  <main className="about-page">
    {/* Banner */}
    <section className="services-hero">
      <div className="services-hero-content" style={{textAlign: 'center'}}>
        <h1 className="hero-title">About Us</h1>
        <p className="services-hero-desc" style={{marginTop: '1.1rem'}}>Our Mission<br />To elevate every indoor environment with technology-driven comfort and unwavering trust.</p>
      </div>
    </section>

    {/* Story */}
    <section className="about-info">
      <div className="ai-grid">
        <div className="ai-l rv-l">
          <div className="lbl">Our History</div>
          <h2 className="h2">Pioneering standard excellence in Bangalore since 2010</h2>
          <p className="body">Air Cool Tech Services started with a simple mission: to provide the most reliable, honest, and expert appliance repair services to every home and office in Bangalore. Over the last 15 years, we have grown from a small operation into a team of over 50 background-verified engineers.</p>
          <p className="body">As home technology evolved, so did we. Today we don't just repair; we optimize. Using advanced diagnostic tools and manufacturer-authorized methods, we ensure your expensive appliances last longer and consume less energy. Our signature 2-hour response guarantee is our promise of reliability to the city of Bangalore.</p>
          <div className="ai-stats">
            <div className="ais-item">
              <div className="ais-n">15+</div>
              <div className="ais-l">Years Experience</div>
            </div>
            <div className="ais-item">
              <div className="ais-n">100%</div>
              <div className="ais-l">Genuine Parts</div>
            </div>
          </div>
        </div>
        <div className="ai-r rv-r">
          <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&h=600&q=80&fit=crop" alt="Expert AC repair" />
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&q=80&fit=crop" alt="Technician checking PCB" />
        </div>
      </div>
    </section>

    {/* Values */}
    <section id="why" className="sec" style={{background:'#fff'}}>
      <div className="sec-inner">
        <div className="sec-head center rv">
          <div className="lbl">Our Values</div>
          <h2 className="h2">What drives Air Cool Tech</h2>
          <p className="body">We believe that a repair service should be as stress-free as possible. That's why we focus on three core pillars.</p>
        </div>
        <div className="why-grid" style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'32px'}}>
          {values.map((v) => (
            <div className="ais-item center" style={{textAlign:'center'}} key={v.title}>
              <img src={v.img} style={{width:'100%', borderRadius:'12px', marginBottom:'20px'}} alt={v.title} />
              <h3 className="h3">{v.title}</h3>
              <p className="body" style={{fontSize:'0.9rem'}}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="team-sec">
      <div className="sec-head center rv">
        <div className="lbl">Meet The Experts</div>
        <h2 className="h2">The people behind the cooling</h2>
        <p className="body">Our leadership team brings decades of collective experience in HVAC and home services.</p>
      </div>
      <div className="team-grid">
        {team.map((member) => (
          <div className="team-card rv" key={member.name}>
            <img src={member.img} alt={member.role} className="team-img" />
            <div className="team-n">{member.name}</div>
            <div className="team-r">{member.role}</div>
          </div>
        ))}
      </div>
    </section>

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

export default About;
