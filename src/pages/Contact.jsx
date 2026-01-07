import React, { useEffect } from "react";
import "../styles/Pages.css";

const Contact = () => {
  useEffect(() => {
    document.title = "ShoeFlex | Contact";
  }, []);

  return (
    <section className="page contact-page">
      <h1 className="contact-title">Get in Touch with ShoeFlex</h1>
      <p className="contact-intro">
        We’re here to help you with any inquiries, support, or custom requests. Reach out to us through any of the following channels.
      </p>

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <h2>Contact Information</h2>

          <p>
            <strong>Email:</strong> support@shoeflex.com
            <br />
            <span className="contact-subtext">
              For general inquiries, order support, and custom design requests.
            </span>
          </p>

          <p>
            <strong>Phone:</strong> +91 98765 43210
            <br />
            <span className="contact-subtext">
              Speak directly with our customer support team for personalized assistance.
            </span>
          </p>

          <p>
            <strong>WhatsApp:</strong> +91 98765 43210
            <br />
            <span className="contact-subtext">
              Quick queries, order updates, or appointment bookings.
            </span>
          </p>

          <p>
            <strong>Showroom Address:</strong>
            <br />
            123 Sneaker Avenue, Mumbai, Maharashtra, India
            <br />
            <span className="contact-subtext">
              Visit our flagship showroom to explore our collections in person.
            </span>
          </p>

          <p>
            <strong>Business Hours:</strong>
            <br />
            Monday – Saturday: 10:00 AM – 8:00 PM
            <br />
            Sunday: By appointment only
          </p>

          <p className="contact-note">
            Private consultations and custom design appointments are available upon request.
          </p>
        </div>

        {/* Optional: Map Placeholder */}
        <div className="contact-map">
          <iframe
            title="ShoeFlex Showroom Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.1234567890!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6321234567%3A0xabcdef123456!2sShoeFlex%20Showroom!5e0!3m2!1sen!2sin!4v161234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Book Appointment CTA */}
      <div className="contact-cta">
        <h2>Book a Private Appointment</h2>
        <p>
          Schedule your visit or one-on-one consultation with our sneaker specialists. Experience ShoeFlex like never before.
        </p>
        <button className="cta-button">Book Now</button>
      </div>
    </section>
  );
};

export default Contact;
