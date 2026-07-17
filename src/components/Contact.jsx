import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Design & Development',
    message: ''
  });
  const [status, setStatus] = useState({ submitted: false, loading: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitted: false, loading: true });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "07bbe468-d38e-4154-99c2-d2a39a01a960",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          subject: `🚀 New Project Inquiry from ${formData.name} - ${formData.service}`,
          from_name: "Wyklive Agency Brief"
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus({ submitted: true, loading: false });
        setFormData({ name: '', email: '', phone: '', service: 'Web Design & Development', message: '' });
      } else {
        alert("Submission error: " + (result.message || "Something went wrong. Please try again."));
        setStatus({ submitted: false, loading: false });
      }
    } catch (error) {
      console.error("Error submitting brief to Web3Forms:", error);
      alert("Could not send message. Please check your internet connection and try again.");
      setStatus({ submitted: false, loading: false });
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="minimal-badge">Start Your Project</div>
          <h2>Initiate Executive Consultation</h2>
          <p>
            Ready to scale? Connect directly with CEO Muhammad Nazam Ud deen or submit our project brief form below.
          </p>
        </div>

        <div className="grid-2" style={{ gap: '3.5rem', alignItems: 'start', maxWidth: '1100px', margin: '0 auto' }}>
          
          {/* Left Column - Direct Contact Information */}
          <div>
            <div className="agency-card agency-card-top-accent" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '0.6rem', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <MapPin size={17} />
                <span>Headquarters & Executive Office</span>
              </div>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
                {siteData.location}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                Operating out of Gujrat, Pakistan with dedicated client communication channels serving North America, UK, Europe, and GCC regions.
              </p>

              {/* Direct CEO & Agency Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase' }}>Direct CEO Email</div>
                    <a href={`mailto:${siteData.email}`} style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', transition: 'color 0.15s ease' }}>{siteData.email}</a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase' }}>Helpline & Phone</div>
                    <a href={`tel:${siteData.phone}`} style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', transition: 'color 0.15s ease' }}>{siteData.phone}</a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '10px', background: 'var(--primary-subtle)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase' }}>Response SLA</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}>Under 2 Hours (24/7 Priority Support)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Card */}
            <div className="agency-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', background: 'var(--primary-subtle)', border: '1px solid var(--primary-border)' }}>
              <div>
                <h4 style={{ fontSize: '1.18rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>Instant WhatsApp Connect</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Chat directly with our lead engineering team</p>
              </div>
              <a
                href="https://wa.me/923157188060?text=Hello%20Wyklive%20Agency,%20I%20would%20like%20to%20discuss%20a%20new%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem', flexShrink: 0 }}
              >
                <MessageSquare size={17} />
                <span>Open Chat</span>
              </a>
            </div>
          </div>

          {/* Right Column - Project Brief Form */}
          <div className="agency-card">
            <h3 style={{ fontSize: '1.65rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Project Brief</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: '2.2rem' }}>
              Fill out your requirements below and our strategy team will prepare a custom proposal and estimate.
            </p>

            {status.submitted ? (
              <div style={{ padding: '2.5rem', textAlign: 'center', background: 'var(--primary-subtle)', borderRadius: '12px', border: '1px solid var(--primary-border)' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                  <Send size={26} />
                </div>
                <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Brief Received</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', maxWidth: '380px', margin: '0 auto 1.8rem auto' }}>
                  Thank you for reaching out. CEO Muhammad Nazam Ud deen or our senior strategist will contact you shortly.
                </p>
                <button
                  onClick={() => setStatus({ submitted: false, loading: false })}
                  className="btn-secondary"
                  style={{ padding: '0.7rem 1.5rem', fontSize: '0.9rem' }}
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-main)' }}>
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Muhammad Nazam"
                    style={{
                      width: '100%', padding: '0.85rem 1.1rem', borderRadius: '8px',
                      background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                      color: 'var(--text-main)', fontSize: '0.96rem', outline: 'none', transition: 'border-color 0.15s ease'
                    }}
                  />
                </div>

                <div className="grid-2" style={{ gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-main)' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="nizam@wyklive.dev"
                      style={{
                        width: '100%', padding: '0.85rem 1.1rem', borderRadius: '8px',
                        background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                        color: 'var(--text-main)', fontSize: '0.96rem', outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-main)' }}>
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+92 315 7188060"
                      style={{
                        width: '100%', padding: '0.85rem 1.1rem', borderRadius: '8px',
                        background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                        color: 'var(--text-main)', fontSize: '0.96rem', outline: 'none'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-main)' }}>
                    Primary Capability Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    style={{
                      width: '100%', padding: '0.85rem 1.1rem', borderRadius: '8px',
                      background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                      color: 'var(--text-main)', fontSize: '0.96rem', outline: 'none'
                    }}
                  >
                    <option value="Web Design & Development">Web Design & Development</option>
                    <option value="SEO & Organic Dominance">SEO & Organic Dominance</option>
                    <option value="Performance Marketing & Ads">Performance Marketing & Ads</option>
                    <option value="Brand Identity & UI/UX">Brand Identity & UI/UX Strategy</option>
                    <option value="Full Digital Transformation">Full Digital Transformation</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.45rem', color: 'var(--text-main)' }}>
                    Project Details & Goals *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your timeline, current challenge, and expected outcomes..."
                    style={{
                      width: '100%', padding: '0.85rem 1.1rem', borderRadius: '8px',
                      background: 'var(--bg-color)', border: '1px solid var(--border-color)',
                      color: 'var(--text-main)', fontSize: '0.96rem', outline: 'none', resize: 'vertical'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="btn-primary"
                  style={{ padding: '1rem', justifyContent: 'center', fontSize: '1rem', marginTop: '0.5rem' }}
                >
                  {status.loading ? (
                    <span>Submitting Project Brief...</span>
                  ) : (
                    <>
                      <span>Submit Project Brief</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
