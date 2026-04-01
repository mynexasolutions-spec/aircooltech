import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: "How quickly can a technician reach me?",
    a: "Our average response time is under 2 hours for most areas in Bangalore. In peak summer (April–June) it may be up to 3 hours. After booking, you receive the technician's name and live tracking via WhatsApp."
  },
  {
    q: "What warranty do you provide on repairs?",
    a: "All repairs come with a 90-day service warranty. If the same issue recurs within this period, we fix it at no additional cost. Spare parts also carry the manufacturer's warranty on top of ours."
  },
  {
    q: "Do you use genuine original spare parts?",
    a: "Yes, always. We source only OEM (Original Equipment Manufacturer) approved spare parts. We never use duplicates or low-quality components, ensuring your appliance performs reliably for years after every repair."
  },
  {
    q: "How is the service charge calculated?",
    a: "There's a nominal visit/inspection charge (₹199–₹299) which is waived if you proceed with the repair. Before any repair begins, our technician provides a complete cost breakdown. You only pay for what you approve."
  },
  {
    q: "Do you service all AC and appliance brands?",
    a: "Yes — our technicians are trained on all major brands: Daikin, LG, Samsung, Voltas, Blue Star, Carrier, Hitachi, O General, Mitsubishi, Panasonic, Whirlpool, Godrej, IFB, Bosch and more. Both older and latest models."
  },
  {
    q: "What is an AMC and is it worth it?",
    a: "An AMC (Annual Maintenance Contract) is a yearly plan covering scheduled visits, priority support and repair discounts. Customers typically save 40–60% compared to pay-per-service pricing, and it significantly extends appliance lifespan."
  },
  {
    q: "Are services available on weekends and holidays?",
    a: "Yes! Air Cool Tech Services operates 7 days a week including Sundays and public holidays. Premium AMC customers get emergency weekend support. We recommend early booking on Sundays as slots fill up quickly."
  },
  {
    q: "How often should I service my AC?",
    a: "We recommend servicing your AC at least twice a year — before and after summer (March and October). For heavily used or dusty environments, quarterly servicing is advisable. Regular servicing improves efficiency and lowers electricity bills."
  },
  {
    q: "Do you handle commercial and office AC systems?",
    a: "Absolutely — we specialize in VRV/VRF multi-split systems, cassette ACs and central cooling for offices, hotels, hospitals and malls. We offer customized AMC plans for businesses with dedicated account managers."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all modes — cash, UPI (GPay, PhonePe, Paytm), net banking, debit/credit cards and bank transfers. Payment is made only after work is completed to your satisfaction. Digital invoice sent via WhatsApp/email."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="container padding-y" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="text-center padding-bottom-large">
        <h4 className="section-subtitle text-secondary">HAVE QUESTIONS?</h4>
        <h2 className="section-title text-dark">Frequently Asked Questions</h2>
      </div>

      <div className="faq-unified-box">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${index === openIndex ? 'active' : ''}`}
            onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
          >
            <div className="faq-question">
              <span>{faq.q}</span>
              <motion.div 
                animate={{ rotate: index === openIndex ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={20} className={index === openIndex ? "text-primary" : "text-muted"}/>
              </motion.div>
            </div>
            <AnimatePresence initial={false}>
              {index === openIndex && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="faq-answer-inner">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
