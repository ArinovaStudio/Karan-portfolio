import React from 'react'

const OurImpact = () => {
    const stats = [
        {
            number: "180K+",
            label: "Happy clients"
        },
        {
            number: "3.1x",
            label: "Lead Conversion Lift"
        },
        {
            number: "42%",
            label: "Faster Sales Cycle"
        },
        {
            number: "42%",
            label: "Reduction in Manual Work"
        },
        {
            number: "42%",
            label: "Reduction in Manual Work"
        },
        {
            number: "2X",
            label: "Pipeline Visibility"
        }
    ]

    return (
        <div className="bg-white py-20">
            <div className="mx-auto">
                {/* Header Section */}
                <div className="mb-16 px-20">
                    <h2 className="text-[4rem] font-unbounded font-black text-black leading-tight mb-3">
                        OUR IMPACT?
                    </h2>
                    <p className="font-montserrat bg-gradient-to-r from-[#0088FF] to-[#B55BFE] bg-clip-text text-transparent text-lg font-medium">
                        Let our stats number speak
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid px-20 font-montserrat grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-16 mb-24">
                    {stats.map((stat, index) => (
                        <div key={index} className="group">
                            <div className="text-[4.5rem] font-bold text-black leading-none mb-3 group-hover:scale-105 transition-transform duration-300">
                                {stat.number}
                            </div>
                            <div className="text-xl text-[#5B9FFF] bg-gradient-to-r from-[#0088FF] to-[#B55BFE] bg-clip-text text-transparent text-lg font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Gradient Background */}
                <div className="bg-gradient-to-r from-[#0088FF] to-[#B55BFE] px-16 py-30 text-center">
                    {/* Content */}
                    <div className="relative z-10">
                        <h3 className="text-5xl font-semibold font-unbounded text-white mb-4 tracking-wide">
                            WHAT ARE YOU WAITING FOR?
                        </h3>
                        <p className="text-xl text-white/90 mb-10 font-light">
                            Escalate your business with hazel-less efforts
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex items-center justify-center gap-6">
                            <button className="bg-[#5A71FF] shadow-[inset_15px_15px_15px_-10px_rgba(71,89,201,0.9),inset_10px_0_10px_-10px_rgba(71,89,201,0.9),inset_15px_10px_10px_-10px_rgba(109,137,255,0.9),inset_-10px_-10px_10px_-10px_rgba(109,137,255,0.9)] backdrop-blur-sm text-white px-10 py-3 rounded-xl text-lg font-medium ">
                                Request a trial
                            </button>
                            <button className="bg-[#546CFF] backdrop-blur-sm text-white px-10 py-3 shadow-[0_15px_15px_10px_rgba(0,0,0,0.07)]  rounded-xl text-lg font-medium">
                                View Pricing
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurImpact