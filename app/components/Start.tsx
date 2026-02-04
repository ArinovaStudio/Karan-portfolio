import React from 'react'
import Image from 'next/image'

const Start = () => {
    return (
        <div className="min-h-screen bg-white relative overflow-hidden">
            {/* Header */}
            <header className="flex justify-between items-center px-3 py-3 max-w-[1440px] mx-auto">
                <div className="text-[2rem] font-black tracking-[-0.02em] text-black">LOGO</div>
                <button className="w-[52px] h-[52px] bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] transition-all duration-200">
                    <div className="space-y-[5px]">
                        <div className="w-6 h-[2px] bg-gray-800 rounded-full"></div>
                        <div className="w-6 h-[2px] bg-gray-800 rounded-full"></div>
                    </div>
                </button>
            </header>

            {/* Main Content Container */}
            <div className="max-w-[1440px] mx-auto px-10 relative">
                {/* Ready to use Agents Badge - Top Right */}
                <div className="absolute top-78 right-36 bg-white/90 backdrop-blur-sm px-7 py-3 rounded-full shadow-[0_5px_30px_20px_rgba(0,0,0,0.06)] z-10">
                    <span className="text-gray-600 text-[0.9rem] font-medium tracking-wide">Ready to use Agents</span>
                </div>

                {/* Robot Image - Background Layer with Blue Glow */}
                <div className="z-50 absolute top-10 right-100 w-[55%] h-[calc(100vh-120px)] flex items-center justify-center rounded-full pointer-events-none">
                    <div className="absolute left-70 -top-70 inset-0 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>
                    <div className="absolute  -top-70 inset-0 flex items-center justify-center">
                        <div
                            className="w-[800px] h-[800px] rounded-full"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(91,159,255,0.45) 0%, rgba(79,143,255,0.15) 40%, rgba(107,165,255,0.08) 65%, transparent 85%)",
                                filter: "blur(40px)",
                            }}
                        ></div>
                    </div>

                    {/* Robot Image */}
                    <div className="relative w-full h-full flex items-center justify-center z-50">
                        <Image
                            src="/robot.png"
                            alt="AI Robot Assistant"
                            width={700}
                            height={700}
                            className="object-contain drop-shadow-2xl"
                            priority
                        />
                    </div>
                </div>

                {/* Text Content - Foreground Layer */}
                <div className="relative  ml-20 pb-20">
                    {/* Main Heading */}
                    <div className="text-[5rem] font-black text-black leading-[0.85] tracking-[0.01em] mb-8">
                        <span className="z-20">
                            AI AGENTS THAT
                        </span>
                        <span className="relative z-20 inline-block">
                            <span className="bg-gradient-to-r from-[#002BFF] to-[#3BDEFF] text-white px-6 py-2 inline-block">
                                EXECUTE
                            </span>
                        </span>
                        .<br />
                        <span className="z-51  relative left-70 inline-block text-[4rem] font-black bg-clip-text text-transparent bg-[linear-gradient(to_bottom,rgb(0,0,0),rgba(0,0,0,0.55))] mix-blend-ovelay">
                            NOT
                            JUST ASSIST.
                        </span>{' '}
                    </div>

                    {/* Enterprise Level Badge - Top Left */}
                    <div className="absolute top-60 left-20 inline-flex items-center bg-white/90 backdrop-blur-sm px-7 py-3 rounded-full shadow-[0_5px_30px_20px_rgba(0,0,0,0.06)] z-20">
                        <span className="text-gray-600 text-[0.9rem] font-medium tracking-wide">Enterprise Level</span>
                    </div>

                    <div className='mt-60 ml-25 w-90'>
                        {/* Description */}
                        <p className="text-gray-600 text-[1.1rem] leading-relaxed max-w-[520px] font-light mb-10">
                            Deploy specialized AI agents across sales, projects, and operations—designed to automate decisions, workflows, and outcomes at scale.
                        </p>
                    </div>
                    {/* Explore Agents Button */}
                    <button className="  absolute left-1/2 bottom-0 -translate-x-1/2   z-51 opacity-90   bg-gradient-to-r from-[rgba(0,149,255,0.3)] to-[rgba(0,143,255,0.35)]  backdrop-blur-[2px]   text-white px-15 py-[15px] rounded-full   text-[1.05rem] font-semibold  transition-all duration-300 ">
                        Explore Agents
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Start