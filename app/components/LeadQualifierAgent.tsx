import React from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const LeadQualifierAgent = () => {
    return (
        <div className="min-h-screen bg-white py-16 px-6">
            <div className="max-w-[1400px] mx-auto">
                {/* Header Section */}
                <div className="flex items-center justify-between mb-20">
                    {/* Logo */}
                    <div className="flex items-center gap-0">
                        <span className="text-4xl font-black text-black">OUR</span>
                        <span className="text-4xl font-black text-white bg-gradient-to-r from-[#002BFF] to-[#3BDEFF] px-4 py-1">
                            AGENTS
                        </span>
                    </div>

                    {/* Tagline */}
                    <div className="text-xl text-gray-500">
                        Future of Quality <span className="text-black font-semibold">Clients</span> & Business <span className="text-black font-semibold">Growth</span>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        {/* Badge */}
                        <div className="inline-block font-space-grotesk">
                            <span className="bg-gradient-to-r from-[#002BFF] to-[#3BDEFF] bg-clip-text text-transparent text-lg font-semibold">
                                Lead Qualifier Agent
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-4xl font-inter font-bold text-black leading-tight">
                            How This Qualify quality leads?
                        </h2>

                        {/* Feature List */}
                        <ul className="space-y-6 font-medium font-inter text-[#3D3D3D]">
                            <li className="flex items-start gap-3">
                                <span className="text-2xl mt-1">•</span>
                                <span className="text-lg  leading-relaxed">
                                    Identifies your business requirements <br/>easily.
                                </span>
                            </li>
                            <li className="flex items-start gap-3 ">
                                <span className="text-2xl mt-1">•</span>
                                <span className="text-lg  leading-relaxed">
                                    Chooses best business owners to target <br/>for you.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-2xl mt-1">•</span>
                                <span className="text-lg  leading-relaxed">
                                    Talk to selected leads based on 10M+ Datasets of <br/>conversations.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-2xl mt-1">•</span>
                                <span className="text-lg leading-relaxed">
                                    Closure rate are 90% and with this rate it closes your <br/>potential leads
                                </span>
                            </li>
                        </ul>

                        {/* Know More Button  */}
                        <button className="mt-18 flex items-center gap-2 px-8 py-3 border-2 border-[#4F8FFF] bg-gradient-to-r from-[#0088FF] to-[#B55BFE] text-[#4F8FFF] bg-clip-text text-transparent text-lg font-semibold rounded-xl text-lg font-semibold transition-all duration-300">
                            Know More
                            <ArrowRight className="text-[#4F8FFF]" />
                        </button>
                    </div>

                    {/* Right Content - Diagram Card */}
                    <div className="w-full h-130 flex justify-center">
                        <div className="rounded-2xl shadow-[0_0px_1px_20px_rgba(0,0,0,0.08)] bg-white p-12 w-[700px] h-full relative">
                            <Image
                                src="/agent.png"
                                alt="Lead Qualifier Diagram"
                                width={700}
                                height={700}
                                className="mx-auto scale-[1.35] drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
                                priority
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default LeadQualifierAgent