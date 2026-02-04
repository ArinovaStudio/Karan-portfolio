import React from 'react'
import Image from 'next/image'
import { MapIcon, MapPinned } from 'lucide-react'

const HowItWorks = () => {
    return (
        <div className="min-h-screen bg-white py-20 px-6">
            <div className="max-w-[1400px] mx-auto">
                {/* Main Heading */}
                <div className="mb-30">
                    <h2 className="text-[4rem] font-unbounded font-semibold leading-[0.95] tracking-tight bg-gradient-to-r from-[#265AFF] via-[#112562E5] to-[#4593FFE5] bg-clip-text text-transparent">
                        HOW IT<br />
                        WORKS?
                    </h2>

                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    {/* Left Side - Steps */}
                    <div className="space-y-16 pl-15">
                        {/* Step 1 */}
                        <div className="flex gap-8 items-start">
                            {/* Number */}
                            <div className="text-[8rem] font-montserrat font-medium bg-gradient-to-r from-[#0088FF] to-[#B55BFE] bg-clip-text text-transparent leading-none">
                                1
                            </div>

                            {/* Content */}
                            <div className="flex-1 pt-6">
                                {/* Icon & Title */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-white rounded-xl shadow-[0_5px_30px_20px_rgba(0,0,0,0.06)] border border-gray-200/20 flex items-center justify-center">
                                        <MapPinned className="w-6 h-6 text-[#0088FF]" />
                                    </div>
                                    <h3 className="text-2xl  font-bold text-black">Central Workspace</h3>
                                </div>

                                {/* Description */}
                                <p className="text-gray-500 text-base font-light">
                                    Lorem ipsum dolor sit amet consectetur. Consectetur <br/>posuere ornare vitae gravida imperdiet eget adipiscing <br/>scelerisque cursus. Sed.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex gap-8 items-start">
                            {/* Number */}
                            <div className="text-[6rem] font-montserrat  font-medium bg-gradient-to-r from-[#0088FF] to-[#B55BFE] bg-clip-text text-transparent leading-none opacity-60">
                                2
                            </div>

                            {/* Content */}
                            <div className="flex-1 pt-6">
                                {/* Icon & Title */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-white shadow-[0_5px_30px_20px_rgba(0,0,0,0.06)] border border-gray-200/20 rounded-xl flex items-center justify-center opacity-60">
                                        <MapIcon className="w-6 h-6 text-[#0088FF]" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-400">Choose Business Type</h3>
                                </div>

                                {/* Description */}
                                <p className="text-gray-400 text-base leading-relaxed font-light">
                                    Lorem ipsum dolor sit amet consectetur. Consectetur posuere <br/>ornare vitae gravida imperdiet eget adipiscing scelerisque <br/>cursus. Sed.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Dashboard Image */}
                    <div className="w-full -mx-10 -mt-30">
                        {/* 3D Dashboard Card */}
                        <div className="transform perspective-1000 hover:scale-105 transition-transform duration-500">
                            <Image
                                src="/card.png"
                                alt="Dashboard Analytics"
                                width={600}
                                height={400}
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HowItWorks