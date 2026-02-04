import { Facebook, Youtube, Instagram, Twitter, Phone, Mail, SendHorizonal } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#272727] text-white py-16 px-6">
      <div className="max-w-[1400px] mx-auto">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-15 mb-12">

          {/* Column 1: About */}
          <div className="md:col-span-1">
            <p className="text-white leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              congue interdum ligula a dignissim. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Sed lobortis orci elementum egestas
              lobortis.
            </p>

            {/* Social Icons */}
            <div className="flex gap-5 text-white mt-4">
              <Facebook className="w-6 h-6 hover:text-blue-400 cursor-pointer" />
              <Youtube className="w-6 h-6 hover:text-red-500 cursor-pointer" />
              <Instagram className="w-6 h-6 hover:text-pink-400 cursor-pointer" />
              <Twitter className="w-6 h-6 hover:text-sky-400 cursor-pointer" />
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-[#3A8FFF] font-unbounded mb-4">Navigation</h3>
            <ul className="space-y-2 text-white">
              <li className="hover:text-[#3A8FFF] cursor-pointer">Home</li>
              <li className="hover:text-[#3A8FFF] cursor-pointer">Agents</li>
              <li className="hover:text-[#3A8FFF] cursor-pointer">Services</li>
              <li className="hover:text-[#3A8FFF] cursor-pointer">Contacts</li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-semibold text-[#3A8FFF] font-unbounded mb-4">Contact</h3>
            <ul className="space-y-5 text-white">
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                +91 6296900966
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                contact@arinova.studio
              </li>
              <li>www.arinova.studio</li>
            </ul>
          </div>

          {/* Column 4: Subscribe */}
          <div>
            <h3 className="text-lg font-semibold text-[#3A8FFF] font-unbounded mb-4">
              Get the latest information
            </h3>

            <div className="flex items-center bg-[#2C2C2C] rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-[#414141] px-4 py-3 text-gray-300 outline-none w-full placeholder-white"
              />
              <button className="bg-blue-600 px-4 py-3 hover:bg-blue-700 transition-all">
                <SendHorizonal className="w-5 h-5 bg-clip fill-current text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full border-t border-gray-700 my-8"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between text-white text-sm">
          <p>Copyright© 2026 Arinova Studio. All Rights Reserved.</p>
          <p className="mt-3 md:mt-0">
            User Terms & Conditions | Privacy Policy
          </p>
        </div>
      </div>
    </footer>
  );
}
