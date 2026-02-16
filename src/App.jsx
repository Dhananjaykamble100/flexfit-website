import { useEffect } from "react";
import Navbar from "./components/Navbar";
import gymImage from "./assets/gym-bg.jpeg";
import gym1 from "./assets/gym-navbg.jpeg";
import gym2 from "./assets/navbg.jpeg";
import gym3 from "./assets/gym-bg.jpeg";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="bg-black text-white">

      <Navbar />

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="h-screen bg-cover bg-center md:bg-fixed relative pt-24"
        style={{ backgroundImage: `url(${gymImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        <div className="relative z-10 flex items-center justify-center h-full px-6 text-center">
          <div
            data-aos="fade-up"
            className="backdrop-blur-md bg-white/10 p-8 md:p-12 rounded-xl shadow-lg border border-white/20"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-blue-500 mb-4">
              FLEXFIT
            </h1>

            <p className="text-lg md:text-2xl mb-6 tracking-widest text-blue-400">
              FLEX IT
            </p>

            <p className="text-gray-300 mb-8">
              Datta Colony, Kaneri, Kolhapur
            </p>

            <a
              href="https://wa.me/919503323964?text=Hi%20I%20want%20to%20join%20FLEXFIT%20Gym"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 px-6 py-3 rounded-lg text-lg transition 
              hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(59,130,246,0.7)]"
            >
              Join Now
            </a>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" data-aos="fade-up" className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-500 mb-4">
          Our Services
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-10 rounded"></div>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            "Weight Training",
            "Cardio",
            "Diet Plan",
            "Personal Trainer (No Extra Fee)"
          ].map((service, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/5 border border-white/10 
              p-6 rounded-xl transition duration-300 
              hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
            >
              <h3 className="text-xl font-semibold mb-3">
                {service}
              </h3>
              <p className="text-gray-400">
                Professional guidance and modern equipment for best results.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MEMBERSHIP ================= */}
      <section id="membership" data-aos="fade-up" className="bg-gray-950 py-20 px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-500 mb-4">
          Membership Plans
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-10 rounded"></div>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 
            p-10 rounded-xl transition duration-300 
            hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
            <h3 className="text-2xl font-bold mb-4">Monthly Plan</h3>
            <p className="text-4xl text-blue-500 font-bold mb-6">₹600</p>
            <p className="text-gray-400">
              Full access to gym equipment & trainer support.
            </p>
          </div>

          <div className="backdrop-blur-md bg-white/5 border border-white/10 
            p-10 rounded-xl transition duration-300 
            hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
            <h3 className="text-2xl font-bold mb-4">3 Month Plan</h3>
            <p className="text-4xl text-blue-500 font-bold mb-6">₹1500</p>
            <p className="text-gray-400">
              Best value plan with full facilities access.
            </p>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery" data-aos="zoom-in" className="py-20 px-6 bg-black text-center">
        <h2 className="text-4xl font-bold text-blue-500 mb-4">
          Our Gym Gallery
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-10 rounded"></div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[gym1, gym2, gym3].map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Gym"
              className="rounded-xl transition duration-300 
              hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
            />
          ))}
        </div>
      </section>

      {/* ================= LADIES SPECIAL ================= */}
      <section id="ladies" data-aos="fade-right" className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-500 mb-4">
          Ladies Special Batch
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-10 rounded"></div>

        <p className="text-gray-400 max-w-2xl mx-auto">
          Dedicated training batch for women with a comfortable and motivating environment.
          Special focus on fitness, weight loss and strength building.
        </p>
      </section>

      {/* ================= GYM TIMING ================= */}
      <section id="timing" data-aos="fade-up" className="bg-gray-950 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-500 mb-6">
          Gym Timing
        </h2>

        <p className="text-xl text-gray-300">
          Morning: 6 AM – 9 AM
        </p>
        <p className="text-xl text-gray-300 mt-2">
          Evening: 6 PM – 9 PM
        </p>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" data-aos="fade-up" className="bg-gray-950 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-500 mb-6">
          Contact Us
        </h2>

        <p className="text-gray-400 mb-2">
          📍 Datta Colony, Kaneri, Kolhapur
        </p>
        <p className="text-gray-400 mb-2">
          📞 9503323964
        </p>
        <p className="text-gray-400 mb-6">
          📸 Instagram: @flexfit.club
        </p>

        <p className="text-gray-600 text-sm">
          © 2026 FLEXFIT Gym. All Rights Reserved.
        </p>
      </section>

    </div>
  );
}

export default App;
