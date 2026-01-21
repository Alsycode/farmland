import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowUp,
  Apple,
  Play
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#ecfdf5] pt-24 pb-5">
      <div className="mx-auto  px-4">
        <div className="rounded-[32px] bg-[#1d533f] px-10 py-14 text-white relative">
          
          {/* TOP BAR */}
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Logo */}
            <div className="text-2xl font-semibold tracking-tight">
              MyFarmland
            </div>

            {/* Social */}
            <div className="flex items-center gap-4 text-sm text-white/80">
              <span>Follow Us</span>
              <Facebook size={16} className="hover:text-white cursor-pointer" />
              <Twitter size={16} className="hover:text-white cursor-pointer" />
              <Instagram size={16} className="hover:text-white cursor-pointer" />
              <Linkedin size={16} className="hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* DIVIDER */}
          <div className="my-10 h-px w-full bg-white/15" />

          {/* MAIN GRID */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 text-sm">

            {/* SUBSCRIBE */}
            <div className="space-y-4 lg:col-span-2">
              <h4 className="font-medium text-white/70">Subscribe</h4>

              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <input
                  type="email"
                  placeholder="Your e-mail"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/50"
                />
                <button className="rounded-full bg-white px-4 py-1 text-xs font-medium text-[#1d533f]">
                  Send →
                </button>
              </div>

              <p className="text-xs text-white/60 max-w-xs">
                Subscribe to our newsletter to receive our weekly feed.
              </p>
            </div>

            {/* DISCOVER */}
            <div className="space-y-3">
              <h4 className="font-medium text-white/70">Discover</h4>
              {["Bangalore", "Mysuru", "Mandya", "Coorg", "Chikkamagaluru", "Hassan"].map(
                (city) => (
                  <p key={city} className="text-white/90">{city}</p>
                )
              )}
            </div>

            {/* QUICK LINKS */}
            <div className="space-y-3">
              <h4 className="font-medium text-white/70">Quick Links</h4>
              <Link className="block text-white/90" to="/about">About</Link>
              <Link className="block text-white/90" to="/contact">Contact</Link>
              <Link className="block text-white/90" to="/blogs">Blog</Link>
              <Link className="block text-white/90" to="/pricing">Pricing Plans</Link>
              <Link className="block text-white/90" to="/privacy">Privacy Policy</Link>
              <Link className="block text-white/90" to="/terms-and-conditions">
                Terms & Conditions
              </Link>
            </div>

            {/* CONTACT */}
            <div className="space-y-3">
              <h4 className="font-medium text-white/70">Contact Us</h4>
              <p className="text-white/90">hi@myfarmland.com</p>
              <p className="text-white/90">+91 98765 43210</p>
            </div>

            {/* ADDRESS */}
            <div className="space-y-3">
              <h4 className="font-medium text-white/70">Our Address</h4>
              <p className="text-white/90">
                2nd Floor, Green Park Road<br />
                Bengaluru, Karnataka
              </p>
            </div>


      
          </div>

          {/* BOTTOM */}
          <div className="mt-14 border-t border-white/15 pt-6 text-center text-xs text-white/60">
            © {new Date().getFullYear()} MyFarmland. All rights reserved.
          </div>

          {/* SCROLL TO TOP */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="
              absolute bottom-6 right-6
              w-10 h-10 rounded-full
              flex items-center justify-center
              bg-white/10 hover:bg-white/20
            "
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
