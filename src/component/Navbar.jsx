import React from "react";
import Container from "./Container";

const Navbar = () => {
  return (
    <div className="bg-white">
      <Container>
        <div>
          <nav className="py-4 flex justify-between items-center mx-4">
            <h1 className="md:text-xl text-sm font-bold">CS — Ticket System</h1>
            <div className="md:flex hidden items-center gap-6">
              <a href="#" className="text-gray-600">
                Home
              </a>
              <a href="#" className="text-gray-600">
                FAQ
              </a>
              <a href="#" className="text-gray-600">
                Changelog
              </a>

              <a href="#" className="text-gray-600">
                Blog
              </a>
              <a href="#" className="text-gray-600">
                Download
              </a>
              <a href="#" className="text-gray-600">
                Contact
              </a>
              <button className="bg-gradient-to-tr from-[#6B35E5] to-[#9C5FF1] text-white px-4 py-2 rounded-lg hover:cursor-pointer">
                + New Ticket
              </button>
            </div>

            <div className="block md:hidden">{/* <MdOutlineMenu /> */}</div>
          </nav>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
