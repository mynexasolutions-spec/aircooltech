import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import PageTransition from '../components/PageTransition';
import { openWhatsAppWithMessage } from '../utils/whatsapp';

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data) => {
    const message = [
      'Hello Perfect AC, I have a query.',
      '',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Area in Bangalore: ${data.area}`,
      `Additional Details: ${data.details || 'Not provided'}`,
    ].join('\n');

    openWhatsAppWithMessage(message);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 4000);
  };

  return (
    <PageTransition>
    {/* Banner Section (matches Services page) */}
    <section className="services-hero">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="services-hero-content text-center"
        >
          <h1 className="hero-title">Contact Us</h1>
          <p className="hero-desc services-hero-desc">
            Have a question or need emergency AC repair? We are available 7 days a week from 8 AM to 8 PM. Drop us a message or call directly.
          </p>
        </motion.div>
      </div>
    </section>
    <section className="page-gradient-bg contact-page-section">
      <div className="container">

      <div className="grid-2 align-start">
        <motion.div 
          className="contact-info glass" 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3 className="mb-4 text-primary">Contact Information</h3>
          
          <div className="contact-item-row">
            <div className="icon-wrap bg-light-primary"><Phone className="text-primary"/></div>
            <div>
              <p className="font-bold text-dark mb-2" style={{ fontWeight: '600' }}>Call Us Directly</p>
              <p className="text-muted"><a href="tel:8630872674">8630872674</a></p>
              <p className="text-muted"><a href="tel:7417922423">7417922423</a></p>
            </div>
          </div>
          

          {/* Location Maps */}
          <div className="contact-item-row" style={{ marginTop: '2rem', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="map-card">
              <p className="font-bold text-dark mb-2" style={{ fontWeight: '600' }}>JP Nagar 5th, Bangalore</p>
              <iframe
                src="https://maps.google.com/maps?q=Jp%20nagar%205th%20bangalore&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="contact-map-embed"
                width="100%" height="220" style={{ border: 0, borderRadius: '12px' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="JP Nagar 5th, Bangalore Map"
              ></iframe>
            </div>
            <div className="map-card">
              <p className="font-bold text-dark mb-2" style={{ fontWeight: '600' }}>Nagaraja Garden, J P Nagar Phase 5, J. P. Nagar, Bengaluru, Karnataka 560078</p>
              <iframe
                src="https://maps.google.com/maps?q=Nagaraja%20Garden%2C%20J%20P%20Nagar%20Phase%205%2C%20J.%20P.%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560078&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="contact-map-embed"
                width="100%" height="220" style={{ border: 0, borderRadius: '12px' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Nagaraja Garden Map"
              ></iframe>
            </div>
          </div>
          
          <div className="contact-item-row">
            <div className="icon-wrap bg-light-primary"><MapPin className="text-primary"/></div>
            <div>
              <p className="font-bold text-dark mb-2" style={{ fontWeight: '600' }}>Our Locations</p>
              <p className="text-muted">JP Nagar 5th, Bangalore</p>
              <p className="text-muted">Nagaraja Garden, J P Nagar Phase 5, J. P. Nagar, Bengaluru, Karnataka 560078</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="contact-form glass"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3 className="mb-4 text-dark">Send a Message</h3>
          
          {submitted ? (
             <div className="bg-light-primary text-primary" style={{ padding: '20px', borderRadius: '12px', textAlign: 'center', fontWeight: '600' }}>
               Redirecting to WhatsApp. Please click send in WhatsApp to confirm your message.
             </div>
          ) : (
             <form onSubmit={handleSubmit(onSubmit)}>
                <div className="input-group">
                  <label className="input-label">Your Name</label>
                  <input type="text" className="form-control" {...register('name', { required: 'Name is required' })} placeholder="Enter your name" />
                  {errors.name && <span className="error-msg">{errors.name.message}</span>}
                </div>

                <div className="input-group">
                  <label className="input-label">Phone Number</label>
                  <input type="tel" className="form-control" {...register('phone', { required: 'Phone number is required', pattern: { value: /^[0-9]{10}$/, message: 'Invalid 10-digit number' } })} placeholder="10-digit mobile number" />
                  {errors.phone && <span className="error-msg">{errors.phone.message}</span>}
                </div>

                <div className="input-group">
                  <label className="input-label">Your Area in Bangalore</label>
                  <input type="text" className="form-control" {...register('area', { required: 'Area is required' })} placeholder="e.g. JP Nagar, Indiranagar" />
                  {errors.area && <span className="error-msg">{errors.area.message}</span>}
                </div>

                <div className="input-group">
                  <label className="input-label">Additional Details (optional)</label>
                  <textarea className="form-control" rows="3" {...register('details')} placeholder="Any extra info or request"></textarea>
                </div>

                <button type="submit" className="btn btn-primary lg" style={{ width: '100%' }}>Send Message</button>
             </form>
          )}
        </motion.div>
      </div>
      </div>
    </section>
    </PageTransition>
  );
};

export default Contact;
