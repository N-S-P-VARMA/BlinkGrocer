import React from 'react';
import './Footer.css'; // CSS code provided below

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-section">
          <h4>Useful Links</h4>
          <ul>
            <li>Blog</li>
            <li>Privacy</li>
            <li>Terms</li>
            <li>FAQs</li>
            <li>Security</li>
            <li>Contact</li>
            <li>Partner</li>
            <li>Franchise</li>
            <li>Seller</li>
            <li>Warehouse</li>
            <li>Deliver</li>
            <li>Resources</li>
            <li>Recipes</li>
            <li>Bistro</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categories <span className="see-all">see all</span></h4>
          <ul className="categories">
            <li>Dairy & Breakfast</li>
            <li>Vegetables & Fruits</li>
            <li>Cold Drinks & Juices</li>
            <li>Bakery & Biscuits</li>
            <li>Dry Fruits, Masala & Oil</li>
            <li>Ice Creams & Desserts</li>
            <li>Beauty & Cosmetics</li>
            <li>Stationery Needs</li>
            <li>Instant & Frozen Food</li>
            <li>Sweet Tooth</li>
            <li>Sauces & Spreads</li>
            <li>Organic & Premium</li>
            <li>Cleaning Essentials</li>
            <li>Personal Care</li>
            <li>Fashion & Accessories</li>
            <li>Tea, Coffee & Health Drinks</li>
            <li>Atta, Rice & Dal</li>
            <li>Baby Care</li>
            <li>Pet Care</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        

        
        <div className="social-icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-x-twitter"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-linkedin-in"></i>
          <i className="fas fa-globe"></i>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
