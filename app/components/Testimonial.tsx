import React from 'react'
import Image from 'next/image'
import { Mail, Facebook, Twitter, Linkedin, Instagram, Youtube, Quote, Star, MapPinned, Headset} from 'lucide-react'

const Testimonial = () => {
    const testimonials = [
        {
            name: "Miss Rose",
            role: "CEO, xyz solutions",
            image: "/robot.png",
            text: "Lorem ipsum dolor sit amet consectetur. Nunc pellentesque ut felis aliquam vestibulum velit donec mal Diam turpis lectus sagittis ultrices tellus in enim. Velit et vel sagittis mattis egestas id. At neque posuere tempor sed. Eu nisi eleismod ipsum hac facilisis. Sit vestibulum.",
            rating: 5
        },
        {
            name: "Miss Rose",
            role: "CEO, xyz solutions",
            image: "/robot.png",
            text: "Lorem ipsum dolor sit amet consectetur. Nunc pellentesque ut felis aliquam vestibulum velit donec mal Diam turpis lectus sagittis ultrices tellus in enim. Velit et vel sagittis mattis egestas id. At neque posuere tempor sed. Eu nisi eleismod ipsum hac facilisis. Sit vestibulum.",
            rating: 4
        },
        {
            name: "Miss Rose",
            role: "CEO, xyz solutions",
            image: "/robot.png",
            text: "Lorem ipsum dolor sit amet consectetur. Nunc pellentesque ut felis aliquam vestibulum velit donec mal Diam turpis lectus sagittis ultrices tellus in enim. Velit et vel sagittis mattis egestas id. At neque posuere tempor sed. Eu nisi eleismod ipsum hac facilisis. Sit vestibulum.",
            rating: 5
        }
    ]

    return (
        <div className="bg-white py-20 px-6">
            <div className="max-w-[1400px] mx-auto">
                {/* Testimonials Section */}
                <div className="mb-24 relative">
                    <div className="absolute -top-18 left-0 right-0 flex items-center justify-center pointer-events-none">
                        <h1 className="text-[4.5rem] font-bold font-unbounded text-black">
                            WHAT OTHER SAYS ABOUT US
                        </h1>
                    </div>

                    {/* Testimonial Cards */}
                    <div className="overflow-x-hidden">
                        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:flex lg:flex-nowrap lg:gap-8">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={index}
                                    className="bg-white z-10 w-full h-auto rounded-3xl px-8 py-5 shadow-[13px_13px_33px_0px_rgba(230,230,230,0.9),-13px_-13px_26px_0px_rgba(255,255,255,0.9),13px_-13px_26px_0px_rgba(230,230,230,0.2),-13px_13px_26px_0px_rgba(230,230,230,0.2),-1px_-1px_2px_0px_rgba(230,230,230,0.5)_inset,1px_1px_2px_0px_rgba(255,255,255,0.3)_inset] transition-all duration-300 hover:transform hover:-translate-y-2 lg:flex-none lg:w-[calc((100%-4rem)/2.5)]"
                                >
                                {/* Profile Section */}
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            width={56}
                                            height={56}
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-black">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>

                                {/* Quote Icon */}
                                <div className="mb-2">
                                    <Quote className="w-4 h-4 bg-clip fill-current text-[#3D3D3D]" />
                                </div>

                                {/* Testimonial Text */}
                                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                    {testimonial.text}
                                </p>

                                {/* Star Rating */}
                                <div className="flex justify-end content-right gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 bg-clip fill-current' : 'text-gray-300'}`} key={i} />
                                    ))}
                                </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Contact Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Side - Contact Info */}
                    <div>
                        <h2 className="text-[4rem] font-unbounded font-bold text-black leading-tight mb-3">
                            Contact us
                        </h2>
                        <p className="text-xl font-montserrat text-[#A8A8A8] mb-10 font-medium">
                            Feel Free To Get In Touch!
                        </p>

                        {/* Contact Info Card */}
                        <div className="bg-[#006FF6] rounded-3xl p-10 text-white">
                            {/* Contact Details */}
                            <div className="mb-10">
                                <h3 className="text-2xl font-bold mb-6">Contact Info</h3>

                                <div className="space-y-5 font-medium">
                                    {/* Email */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-5 h-5 text-black" />
                                        </div>
                                        <span className="text-lg">contact@arinova.studio</span>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Headset className="w-5 h-5 text-black" />
                                        </div>
                                        <span className="text-lg">+91 6296900966</span>
                                    </div>

                                    {/* Address */}
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                                            <MapPinned className="w-5 h-5 text-black" />
                                        </div>
                                        <span className="text-lg">139 Merchant Place, Cobleskill NY 12043</span>
                                    </div>
                                </div>
                            </div>

                            {/* Follow us Section */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6">Follow us</h3>
                                <div className="flex gap-6">
                                    <div className="relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-white rounded-full blur-lg opacity-50 group-hover:opacity-60 transition-opacity"></div>
                                        <div className="relative w-12 h-12 flex items-center justify-center">
                                            <Facebook className="w-6 h-6 text-white drop-shadow-md" />
                                        </div>
                                    </div>
                                    <div className="relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-white rounded-full blur-lg opacity-50 group-hover:opacity-60 transition-opacity"></div>
                                        <div className="relative w-12 h-12 flex items-center justify-center">
                                            <Twitter className="w-6 h-6 text-white drop-shadow-md" />
                                        </div>
                                    </div>
                                    <div className="relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-white rounded-full blur-lg opacity-50 group-hover:opacity-60 transition-opacity"></div>
                                        <div className="relative w-12 h-12 flex items-center justify-center">
                                            <Linkedin className="w-6 h-6 text-white drop-shadow-md" />
                                        </div>
                                    </div>
                                    <div className="relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-white rounded-full blur-lg opacity-50 group-hover:opacity-60 transition-opacity"></div>
                                        <div className="relative w-12 h-12 flex items-center justify-center">
                                            <Instagram className="w-6 h-6 text-white drop-shadow-md" />
                                        </div>
                                    </div>
                                    <div className="relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-white rounded-full blur-lg opacity-50 group-hover:opacity-60 transition-opacity"></div>
                                        <div className="relative w-12 h-12 flex items-center justify-center">
                                            <Youtube className="w-6 h-6 text-white drop-shadow-md" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className="bg-white rounded-3xl p-10">
                        <form className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Full Name *"
                                    className="w-full shadow-[9px_9px_23px_0px_#E0E0E0E5,-9px_-9px_18px_0px_#FFFFFFE5,9px_-9px_18px_0px_#E0E0E033,-9px_9px_18px_0px_#E0E0E033,-1px_-1px_2px_0px_#E0E0E080_inset,1px_1px_2px_0px_#FFFFFF4D_inset] px-6 py-4 rounded-xl border border-gray-200 focus:border-[#0B7EFF] bg-[#F4F4F4]"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email address *"
                                    className="w-full shadow-[9px_9px_23px_0px_#E0E0E0E5,-9px_-9px_18px_0px_#FFFFFFE5,9px_-9px_18px_0px_#E0E0E033,-9px_9px_18px_0px_#E0E0E033,-1px_-1px_2px_0px_#E0E0E080_inset,1px_1px_2px_0px_#FFFFFF4D_inset] px-6 py-4 rounded-xl border border-gray-200 focus:border-[#0B7EFF] bg-[#F4F4F4]"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <input
                                    type="tel"
                                    placeholder="Phone No. *"
                                    className="w-full shadow-[9px_9px_23px_0px_#E0E0E0E5,-9px_-9px_18px_0px_#FFFFFFE5,9px_-9px_18px_0px_#E0E0E033,-9px_9px_18px_0px_#E0E0E033,-1px_-1px_2px_0px_#E0E0E080_inset,1px_1px_2px_0px_#FFFFFF4D_inset] px-6 py-4 rounded-xl border border-gray-200 focus:border-[#0B7EFF] bg-[#F4F4F4]"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <textarea
                                    placeholder="Message *"
                                    rows={6}
                                    className="w-full shadow-[9px_9px_23px_0px_#E0E0E0E5,-9px_-9px_18px_0px_#FFFFFFE5,9px_-9px_18px_0px_#E0E0E033,-9px_9px_18px_0px_#E0E0E033,-1px_-1px_2px_0px_#E0E0E080_inset,1px_1px_2px_0px_#FFFFFF4D_inset] px-6 py-4 rounded-xl border border-gray-200 focus:border-[#0B7EFF] bg-[#F4F4F4] resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full  bg-[#0B7EFF] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#0A6FE6] transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Testimonial
