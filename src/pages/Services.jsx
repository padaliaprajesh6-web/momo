import React, { useEffect } from "react";
import "../styles/Pages.css";

const Services = () => {
  useEffect(() => {
    document.title = "ShoeFlex | Services";
  }, []);

  return (
    <section className="page services-page">
      <h1 className="services-title">Our Services</h1>
      <p className="services-subtitle">
        Premium services designed to deliver comfort, style, and confidence with every step.
      </p>

      <div className="services-grid">
        {/* Custom Shoe Design */}
        <div className="service-card">
          <h2>Custom Shoe Design</h2>
          <p>
            Personalize your sneakers with unique colors, materials, and finishes tailored to your style and comfort.
          </p>
          <ul className="service-details">
            <li>Handpicked premium materials</li>
            <li>One-on-one design consultation</li>
            <li>Perfect fit customization</li>
          </ul>
        </div>

        {/* Fast Home Delivery */}
        <div className="service-card">
          <h2>Fast Home Delivery</h2>
          <p>
            Get your favorite sneakers delivered safely to your doorstep with our reliable and quick delivery network.
          </p>
          <ul className="service-details">
            <li>Pan-India delivery coverage</li>
            <li>Secure and elegant packaging</li>
            <li>Real-time order tracking</li>
          </ul>
        </div>

        {/* Easy Returns */}
        <div className="service-card">
          <h2>Easy Returns</h2>
          <p>
            Not satisfied with your purchase? Enjoy hassle-free returns and exchanges within 7 days.
          </p>
          <ul className="service-details">
            <li>No questions asked policy</li>
            <li>Quick pickup service</li>
            <li>Instant replacement options</li>
          </ul>
        </div>

        {/* 24/7 Customer Support */}
        <div className="service-card">
          <h2>24/7 Customer Support</h2>
          <p>
            Our dedicated support team is available round the clock to assist you with orders, returns, and queries.
          </p>
          <ul className="service-details">
            <li>Live chat & email support</li>
            <li>Order & size guidance</li>
            <li>Priority issue resolution</li>
          </ul>
        </div>

        {/* Premium Quality Assurance */}
        <div className="service-card">
          <h2>Premium Quality Assurance</h2>
          <p>
            Each pair of sneakers undergoes strict quality checks to ensure durability, comfort, and flawless finishing before it reaches you.
          </p>
          <ul className="service-details">
            <li>High-quality stitching and material inspection</li>
            <li>Durability tested for everyday wear</li>
            <li>Flawless finishing and comfort assurance</li>
          </ul>
        </div>

        {/* Comfort & Performance Fit */}
        <div className="service-card">
          <h2>Comfort & Performance Fit</h2>
          <p>
            Engineered for everyday wear and active lifestyles, our shoes provide superior cushioning, breathability, and support for all-day comfort.
          </p>
          <ul className="service-details">
            <li>Breathable, flexible materials</li>
            <li>Ergonomic sole for all-day comfort</li>
            <li>Performance-tested for active use</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
