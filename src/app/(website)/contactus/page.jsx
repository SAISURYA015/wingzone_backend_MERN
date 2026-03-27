"use client";
import Image from "next/image";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";

export default function ContactSection() {
  return (
    <div>
      {/* Main Navbar */}
      <NavBar active="contactus" />
      <section className="bg-black py-16 flex justify-center">
        <div className="max-w-5xl w-full flex flex-col md:flex-row">
          {/* LEFT IMAGE */}
          <div className="md:w-1/2">
            <Image
              src="/images/contact/contactwz.png" // replace with your image path
              alt="Contact"
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="md:w-1/2 bg-black text-white p-8 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Having <span className="font-extrabold">Questions?</span>
            </h2>

            <p className="text-sm mb-2 text-orange-400 font-semibold">
              Visit us
            </p>

            <p className="text-sm text-gray-300 mb-6 leading-relaxed">
              Wingzone is committed to making sure all our guests have a first
              class experience
            </p>

            <button className="bg-[#e7603e] hover:bg-[#cf4f2f] transition px-8 py-3 text-white font-semibold w-fit">
              Contact
            </button>
          </div>
        </div>
      </section>

      <Footer active="contactus" />
    </div>
  );
}
