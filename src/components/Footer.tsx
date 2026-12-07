import { Link } from "react-router-dom";
import { Truck, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const company = {
    name: "Johnson Freight Transportation",
    owner: "Devante Johnson",
    phone: "(833) 970-6211",
    email: "devantej@johnsonfreighttransportation.com",
    //email: "info@johnsonfreighttransportation.com",
    //address: "--",
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight leading-none">
                  JOHNSON FREIGHT
                </span>
                <span className="text-[10px] text-blue-400 font-semibold tracking-[0.2em] uppercase">
                  Transportation LLC
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading the way in logistics with over 15+ years of dedicated experience. 
              Providing reliable, efficient, and transparent freight solutions across the USA.
            </p>
            <div className="flex space-x-4">
              <a href="https://web.facebook.com/johnsonfreighttransportation" target="_blank" className="p-2 bg-gray-900 rounded-full hover:bg-blue-600 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              {/*<a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-blue-600 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>*/}
              <a href="https://www.linkedin.com/in/johnson-freight-transportation-llc-4182b3410/" target="_blank" className="p-2 bg-gray-900 rounded-full hover:bg-blue-600 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://www.instagram.com/johnsonfreighttransportation/" target="_blank" className="p-2 bg-gray-900 rounded-full hover:bg-blue-600 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors">Our Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-blue-400 transition-colors">Portfolio</Link></li>
              {/*<li><Link to="/shipper-portal" className="text-gray-400 hover:text-blue-400 transition-colors">Shipper Portal</Link></li>
              <li><Link to="/carrier-portal" className="text-gray-400 hover:text-blue-400 transition-colors">Carrier Portal</Link></li>*/}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              {/*<li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>{company.address}</span>
              </li>*/}
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <span>{company.phone}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <span>{company.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest logistics news.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-gray-900 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-blue-500 outline-none text-sm"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-lg transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Owner: {company.owner}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
