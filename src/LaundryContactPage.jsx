import { FaWhatsapp } from "react-icons/fa";
import hero from "./assets/contact-hero.png";

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center px-4 py-10">
      <div className="relative w-[1000px] max-w-6xl bg-[#f29b61] 
        rounded-tl-[400px] rounded-bl-[400px] rounded-tr-[300px] 
        p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        
        {/* Left: image */}
        <div className="flex-shrink-0 w-40 sm:w-56 md:w-72 lg:w-80 flex justify-center">
          <img
            src={hero}
            alt="contact-hero"
            className="w-full object-contain drop-shadow-xl -mt-4 md:-mt-10"
          />
        </div>

        {/* Right: form */}
        <div className="flex-1 w-full">
          <h1 className="text-white text-2xl md:text-3xl font-semibold text-center mb-6">
            Contact Us
          </h1>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="w-[80%] bg-[#fbbd8f] placeholder-white py-3 px-4 rounded outline-none text-sm mx-auto block"
            />
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-[80%] bg-[#fbbd8f] placeholder-white py-3 px-4 rounded outline-none text-sm mx-auto block"
            />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-[80%] bg-[#fbbd8f] placeholder-white py-3 px-4 rounded outline-none text-sm mx-auto block"
            />
            <input
              type="text"
              placeholder="Enter your address"
              className="w-[80%] bg-[#fbbd8f] placeholder-white py-3 px-4 rounded outline-none text-sm mx-auto block"
            />
            <textarea
              placeholder="Enter your message"
              className="w-[80%] bg-[#fbbd8f] placeholder-white py-3 px-4 rounded outline-none text-sm h-24 resize-none mx-auto block"
            />
            <button
              type="submit"
              className="mx-auto block w-[50%] bg-[#0ea64b] text-white py-3 rounded-full shadow-md text-sm hover:bg-green-600 transition"
            >
              Contact Us
            </button>
          </form>
        </div>
      </div>

      {/* Floating phone button */}
      <button className="fixed left-5 bottom-20 w-12 h-12 bg-[#2f8cff] rounded-full flex items-center justify-center shadow-lg z-50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 5a2 2 0 012-2h1.6a1 1 0 01.95.68l.8 2.4a1 1 0 01-.25 1.02L6.4 9.6a15 15 0 006 6l2.52-1.3a1 1 0 011.02-.25l2.4.8a1 1 0 01.68.95V19a2 2 0 01-2 2H19C9.6 21 3 14.4 3 5z"
          />
        </svg>
      </button>

      {/* Floating WhatsApp button */}
      <button className="fixed right-5 bottom-20 w-12 h-12 bg-[#00c853] rounded-full flex items-center justify-center shadow-lg z-50">
        <FaWhatsapp className="h-6 w-6 text-white" />
      </button>
    </div>
  );
}
