import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const amcPlans = [
  {
    id: 1,
    tier: 'BASIC PLAN',
    name: 'Essential Care',
    price: '1499',
    image: '/images/IMG_3215.webp',
    note: 'Perfect for a single AC unit or one home appliance',
    points: [
      '2 scheduled service visits',
      'Priority booking',
      '15% discount on repairs',
      'Phone support',
      '30-day parts warranty',
    ],
    buttonText: 'Get Started',
    buttonType: 'outline',
  },
  {
    id: 2,
    tier: 'STANDARD PLAN',
    name: 'Complete Home',
    price: '3999',
    image: '/images/IMG_3216.webp',
    note: 'Covers up to 3 ACs or any 3 home appliances',
    points: [
      '4 scheduled service visits',
      'Priority 2-hour response',
      '25% discount on spare parts',
      'Free gas top-up (1 unit)',
      '24/7 WhatsApp support',
      '90-day service warranty',
    ],
    buttonText: 'Get Started',
    buttonType: 'primary',
    popular: true,
  },
  {
    id: 3,
    tier: 'PREMIUM PLAN',
    name: 'Business & Enterprise',
    price: '9999',
    image: '/images/IMG_3218.webp',
    note: 'For offices, hotels and VRV/VRF commercial systems',
    points: [
      'Monthly service visits',
      'Dedicated account manager',
      '35% discount on all repairs',
      'Emergency weekend support',
      'Fault reporting dashboard',
      '1-year parts warranty',
    ],
    buttonText: 'Call Now',
    buttonType: 'outline',
  },
];

const AMCPlans = () => {
  return (
    <section className="amc-section" id="amc-plans">
      <div className="amc-overlay"></div>
      <div className="container amc-content-wrap">
        <motion.div
          className="text-center amc-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h4 className="section-subtitle amc-subtitle">AMC PLANS</h4>
          <h2 className="section-title text-white">Annual Maintenance Contracts</h2>
          <p className="amc-intro">
            Protect your appliances year-round with structured AMC plans with priority service,
            scheduled maintenance, and major savings.
          </p>
        </motion.div>

        <div className="amc-grid">
          {amcPlans.map((plan, idx) => (
            <motion.article
              key={plan.id}
              className={`amc-card ${plan.popular ? 'amc-card-popular' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
            >
              {plan.popular && <span className="amc-popular-tag">Most Popular</span>}

              <img src={plan.image} alt={plan.name} className="amc-card-image" />

              <div className="amc-card-body">
                <p className="amc-tier">{plan.tier}</p>
                <h3 className="amc-name">{plan.name}</h3>
                <p className="amc-price">₹{plan.price} <span>/ year</span></p>
                <p className="amc-note">{plan.note}</p>

                <ul className="amc-points">
                  {plan.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="amc-card-action">
                  <Link
                    to={plan.buttonText === 'Contact Us' ? '/contact' : '/book'}
                    className="btn btn-primary w-full"
                  >
                    {plan.buttonText}
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AMCPlans;
