import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, ShieldCheck, Zap, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    id: 1,
    category: "EXPERT COOLING",
    title: "AC Repair",
    description: "Expert diagnosis and repair of all AC faults with quick on-site resolution and quality spare support.",
    image: "/images/IMG_3215.webp",
    features: ["Gas Leak Detection & Fixing", "Compressor Repair", "PCB Repair", "Fan Motor Issues", "Cooling Performance Recovery", "Electrical Safety Check"],
    reversed: false
  },
  {
    id: 2,
    category: "RESIDENTIAL COOLING",
    title: "Split & Window Air Conditioners",
       description: "From annual deep cleaning to complex PCB repairs and gas refills, we provide end-to-end support for all residential AC brands in Bangalore.",
    image: "/images/IMG_3215.webp",
    features: ["Chemical Jet Wash", "Gas Refill (Eco Friendly)", "PCB & Sensor Repair", "Drainage Unblocking", "Energy Efficiency Audit", "Copper Piping Fix"],
    reversed: true
  },
  {
    id: 3,
    category: "AESTHETIC COOLING",
    title: "Cassette AC Service",
    description: "Precision servicing for ceiling-mounted cassette units. Ideal for high-end homes, showrooms, and offices where aesthetics are priorities.",
    image: "/images/IMG_3218.webp",
    features: ["Internal Motor Tuning", "Four-Way Vane Check", "Pump System Cleaning", "Anti-Leak Sealing", "Air Filter Sterilization", "Noise Dampening"],
    reversed: false
  },
  {
    id: 4,
    category: "INDUSTRIAL SCALE",
    title: "VRF & VRV Services",
    description: "Specialized maintenance for variable refrigerant flow systems. We ensure your large-scale cooling remains energy-efficient and reliable.",
    image: "/images/IMG_3210.webp",
    features: ["Refrigerant Flow Balancing", "Compressor Health Check", "Smart Controller Setup", "Condenser Unit Mapping", "Custom Control Logic", "Bulk Gas Refilling"],
    reversed: true
  },
  {
    id: 5,
    category: "AESTHETIC COOLING",
    title: "AC Service / Cleaning",
    description: "Thorough cleaning for better cooling and efficiency using professional jet cleaning and hygiene-safe methods.",
    image: "/images/IMG_3213.webp",
    features: ["Indoor/Outdoor Unit Cleaning", "Filter Cleaning", "Drain Pipe Clearing", "Performance Check", "Airflow Calibration", "Hygiene Sanitization"],
    reversed: false
  },
  {
    id: 6,
    category: "COOLING RECOVERY",
    title: "AC Gas Refilling",
    description: "Detect leaks and refill refrigerant for maximum cooling with pressure-tested precision charging.",
    image: "/images/IMG_3214.webp",
    features: ["Pressure Testing", "Leak Repair", "Original Refrigerant", "Level Calibration", "Cooling Recovery", "Post-Refill Inspection"],
    reversed: true
  },
  {
    id: 7,
    category: "RESIDENTIAL SUPPORT",
    title: "AC Installation",
    description: "Safe and proper installation of Window and Split ACs with vacuuming, electrical checks, and stable mounting.",
    image: "/images/IMG_3216.webp",
    features: ["Wall Mounting", "Copper Piping Setup", "Vacuuming Process", "Electrical Wiring", "Drain Path Setup", "Uninstallation Service"],
    reversed: false
  },
  {
    id: 8,
    category: "RENTAL SOLUTIONS",
    title: "AC Rent (Window & Split)",
    description: "Affordable AC rentals for homes and offices with flexible periods and dependable service support.",
    image: "/images/IMG_3217.webp",
    features: ["Latest Models", "Free Installation", "Flexible Duration", "Free Basic Maintenance", "Quick Replacement", "Budget-Friendly Plans"],
    reversed: true
  },
  {
    id: 9,
    category: "INDUSTRIAL COOLING",
    title: "Chiller Plant Maintenance",
    description: "End-to-end maintenance of industrial chiller plants for uninterrupted cooling in large facilities.",
    image: "/images/IMG_3220.webp",
    features: ["Water Chemistry Check", "Tower Maintenance", "Pump Servicing", "Annual AMC", "Breakdown Support", "Efficiency Tuning"],
    reversed: false
  },
  {
    id: 10,
    category: "COMMERCIAL AIRFLOW",
    title: "AHU (Air Handling Unit)",
    description: "Servicing systems that regulate and circulate air to maintain ideal temperature and humidity.",
    image: "/images/IMG_3208.webp",
    features: ["Filter Replacement", "Belt Adjustment", "Coil Cleaning", "Motor Greasing", "Airflow Balancing", "Routine Health Checks"],
    reversed: true
  },
  {
    id: 11,
    category: "WATER APPLIANCES",
    title: "Water Cooler Repair",
    description: "Commercial and residential water cooler servicing for steady cooling and hygienic operation.",
    image: "/images/IMG_3211.webp",
    features: ["Tank Cleaning", "Thermostat Repair", "Gas Charging", "Tap Replacement", "Leak Sealing", "Cooling Recovery"],
    reversed: false
  },
  {
    id: 12,
    category: "KITCHEN COOLING",
    title: "Refrigerator Service",
    description: "Repair for single, double-door, and side-by-side refrigerators with reliable spare replacement support.",
    image: "/images/IMG_3216.webp",
    features: ["No Cooling Fix", "Defrost Issue Repair", "Door Gasket Replacement", "Compressor Support", "Thermostat Check", "Gas Charging"],
    reversed: true
  },
  {
    id: 13,
    category: "HOME APPLIANCES",
    title: "Washing Machine Repair",
    description: "On-site repair for front-load, top-load, and semi-automatic washing machines of all major brands.",
    image: "/images/IMG_3212.webp",
    features: ["Drum Repair", "Drain Issue Fix", "Motherboard Fix", "Spin Cycle Issues", "Inlet Valve Service", "Motor Coupling Check"],
    reversed: false
  },
  {
    id: 14,
    category: "SMART KITCHEN",
    title: "Microwave Oven Repair",
    description: "Safe and specialized electrical repair for solo and convection ovens. We handle magnetron and keypad issues with precision.",
    image: "/images/IMG_3214.webp",
    features: ["Magnetron Test", "Turntable Motor Fix", "Touchpad Service", "Electrical Grounding", "Door Catch Repair", "Radiation Safety Check"],
    reversed: true
  },
  {
    id: 15,
    category: "HEATING CARE",
    title: "Geyser & Water Heaters",
    description: "Installation and repair focusing on electrical safety and pressure valve stability to ensure long-term unit safety.",
    image: "/images/IMG_3211.webp",
    features: ["Coil Scale Removal", "Pressure Valve Inspection", "Thermal Cut-off Fix", "Heating Element Setup", "Airtight Leak Test", "Copper Tank Repair"],
    reversed: false
  }
];

const ServicesPage = () => {
  return (
    <PageTransition>
      <div className="services-page">
        {/* Banner Section */}
        <section className="services-hero">
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="services-hero-content text-center"
            >
              <h1 className="hero-title">Services</h1>
              <p className="hero-desc services-hero-desc">
                Professional cooling and appliance support with trained technicians, transparent pricing, and quick response.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Detailed Services Sections */}
        {servicesData.map((service, index) => (
          <section key={service.id} className={`service-detail-section ${index % 2 !== 0 ? 'bg-light-primary' : ''}`}>
            <div className="container">
              <div className={`service-detail-grid ${service.reversed ? 'reversed' : ''}`}>
                <motion.div 
                  initial={{ opacity: 0, x: service.reversed ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="service-detail-image"
                >
                  <img src={service.image} alt={service.title} className="detail-img rounded-xl" />
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: service.reversed ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="service-detail-content"
                >
                  <span className="category-tag text-primary">{service.category}</span>
                  <h2 className="section-title text-dark mb-4">{service.title}</h2>
                  <p className="text-muted mb-4">{service.description}</p>
                  
                  <div className="features-list-grid">
                    {service.features.map(feat => (
                      <div key={feat} className="feature-item-row">
                        <CheckCircle2 className="text-success" size={20} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="cta-row mt-4 pt-3">
                    <Link to="/book" className="btn btn-primary lg">Book Now</Link>
                    <a href="https://wa.me/919810103844" className="btn btn-outline lg">
                      <MessageCircle size={20} /> WhatsApp
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        {/* Final CTA Section */}
        <section className="final-cta-section container block-margin-top pb-5">
          <motion.div 
            whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
            viewport={{ once: true }}
            className="cta-card-premium"
          >
            <div className="cta-card-content">
              <h2 className="text-white mb-3">Ready to Book a Service?</h2>
              <p className="text-white mb-4">Choose your required service and get quick technician support with warranty-backed work.</p>
              <div className="cta-buttons">
                <Link to="/book" className="btn btn-white lg">Schedule Visit Now</Link>
                <div className="trust-badges-cta">
                  <div className="cta-badge"><Clock size={16} /> 2hr Arrival</div>
                  <div className="cta-badge"><ShieldCheck size={16} /> 30 Day Warranty</div>
                  <div className="cta-badge"><Zap size={16} /> Best Prices</div>
                </div>
              </div>
            </div>
            <div className="cta-card-decoration"></div>
          </motion.div>
        </section>
      </div>
    </PageTransition>
  );
};

export default ServicesPage;
