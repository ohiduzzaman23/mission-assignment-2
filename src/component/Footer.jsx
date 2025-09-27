import React from "react";
import Container from "./Container";

const Footer = () => {
  return (
    <div>
      <footer className="bg-black text-gray-300 px-5 py-12 text-left">
        <Container>
          <div className="grid md:grid-cols-5 gap-8 border-b-1 border-[#242424] pb-10">
            <div>
              <h3 className="text-white font-semibold mb-2">
                CS — Ticket System
              </h3>
              <p className="text-sm">
                CS Ticket System is a smart solution to track and manage
                customer issues efficiently. It helps teams respond faster,
                monitor progress, and streamline the support process. With a
                simple interface, everything stays organized for better customer
                satisfaction and teamwork.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Company</h4>
              <ul className="space-y-1 text-sm">
                <li>About Us</li>
                <li>Our Mission</li>
                <li>Contact Saled </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Services</h4>
              <ul className="space-y-1 text-sm">
                <li>Products & Services</li>
                <li>Customer Stories</li>
                <li>Download Apps</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Information</h4>
              <ul className="space-y-1 text-sm">
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Join Us</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Social Links</h4>
              <ul className="space-y-1 text-sm">
                <li>
                  <i class="fa-brands fa-x-twitter"></i> @CS — Ticket System
                </li>
                <li>
                  <i class="fa-brands fa-linkedin"></i> @CS — Ticket System
                </li>
                <li>
                  <i class="fa-brands fa-facebook"></i> @CS — Ticket System
                </li>
                <li>
                  <i class="fa-solid fa-envelope"></i> support@cst.com
                </li>
              </ul>
            </div>
          </div>
          <div className="text-left text-gray-500 text-sm mt-8">
            © 2025 CS — Ticket System.
            <br className="block md:hidden" /> All rights reserved.
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default Footer;
{
  /* 
 
  
//   */
}
