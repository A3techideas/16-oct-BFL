"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const cardData = {
    "Career-Focused": {
      title: "Career-Focused",
      content: "Breakfree helps professionals manage their finances with career-specific features like salary tracking, bonus planning, and investment strategies tailored to your industry and career stage."
    },
    "Goal-Oriented": {
      title: "Goal-Oriented", 
      content: "Set and achieve your financial goals with Breakfree&apos;s smart goal tracking, automated savings, and personalized recommendations to help you reach milestones faster."
    },
    "Growth-Minded": {
      title: "Growth-Minded",
      content: "Build wealth and grow your money with Breakfree&apos;s investment tools, portfolio management, and AI-powered insights to maximize your financial growth potential."
    }
  };
  const coreFeatureSvgs = [
    "/contact.svg",    // 1st slide
    "/addbiller.svg",   // 2nd slide
    "/budget.svg",     // 3rd slide
    "/investment.svg", // 4th slide
    "/loan.svg",       // 5th slide
    "/chatbot.svg",    // 6th slide
    "/contact.svg"     // 7th slide (same as first)
  ];
  const coreFeatureTitles: string[][] = [
    ["Smart Wallet &", "Peer-to-Peer", "Payments"],
    ["Set & Pay", "Bills On", "Your Terms"],
    ["Goal-Based", "Financial Planning"],
    ["Live Investment", "Tracking", "& Insights"],
    ["Quick Loans", "When You", "Need Them"],
    ["AI-Powered", "Money", "Management"],
    ["Built-in Health", "Insurance", "Options"]
  ];
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - UPDATED HEIGHT */}
      <section className="bg-[#102A43] min-h-[95vh] sm:min-h-[95vh] lg:min-h-[95vh] relative flex flex-col">
        {/* Header - Fixed at top */}
        <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-4 sm:px-8 lg:px-16 py-4 sm:py-6 z-10">
          <Image
            src="/logo.svg"
            alt="Breakfree Logo"
            width={60}
            height={60}
            className="text-white w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 next-image-svg"
            style={{transform: 'translateZ(0)', backfaceVisibility: 'hidden'}}
            priority
          />
          <button className="bg-[#1E88E5] text-white px-3 sm:px-6 py-1 sm:py-2 rounded-lg flex items-center gap-1 sm:gap-2 text-xs sm:text-sm lg:text-base">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span className="hidden sm:inline">Download</span>
            <span className="sm:hidden">Download</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 lg:py-0 pt-20 sm:pt-24 lg:pt-0 flex-1">
          <div className="flex-1 flex flex-col items-center lg:items-start max-w-2xl lg:max-w-none text-center lg:text-left justify-center lg:ml-8">
            {/* H1 - UPDATED VERTICAL ALIGNMENT */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-8xl font-[300] text-white mb-2 sm:mb-4 lg:mb-4 leading-tight whitespace-nowrap">
              Breakfree is coming soon
            </h1>
            <p className="text-sm sm:text-lg lg:text-xl text-white mb-3 sm:mb-6 lg:mb-6 leading-relaxed">
              The smarter ways to Pay, Save & Borrow all in one secure app.
            </p>

            {/* Feature Tiles */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center lg:flex lg:flex-row lg:gap-9 gap-2 sm:gap-3 lg:mt-24 sm:mt-4 lg:justify-start ">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  ),
                  title: "Smart Analytics"
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  ),
                  title: "Mobile First"
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ),
                  title: "Bank Security"
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                      <circle cx="6" cy="8" r="1" fill="currentColor"/>
                      <circle cx="14" cy="12" r="1" fill="currentColor"/>
                      <circle cx="8" cy="14" r="0.5" fill="currentColor"/>
                    </svg>
                  ),
                  title: "AI Powered"
                }
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center justify-center min-w-0 lg:items-start lg:text-left">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-[#D9D9D9] rounded-full flex items-center justify-center text-[#102A43] mb-1 sm:mb-3">
                    <div className={`scale-75 sm:scale-100 lg:scale-125 ${index === 3 ? "scale-90 sm:scale-110 lg:scale-135" : ""}`}>
                      {feature.icon}
                    </div>
                  </div>
                  <p className="text-white text-xs sm:text-base lg:text-sm font-medium text-center lg:text-left leading-tight px-1 lg:px-0 lg:whitespace-normal lg:break-words">{feature.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile and Tablet - Side by side layout */}
          <div className="flex-1 flex flex-row items-center justify-center gap-0   sm:gap-1 lg:hidden mt-4 sm:mt-6 ">
            <div className="relative">
                <div className="absolute bg-[#fff] rounded-full w-[180px] h-[180px] left-[120px] top-[120px] blur-sm" style={{boxShadow: '0 0 0px rgba(217, 217, 217, 0.3), 0 0 120px rgba(217, 217, 217, 0.2), 0 0 180px rgba(217, 217, 217, 0.1)'}}></div>
              <Image
                src="/home.svg"
                alt="Breakfree App Screenshot"
                width={400}
                height={800}
                className="w-[280px] sm:w-[250px] h-auto relative z-10 next-image-svg"
                style={{transform: 'translateZ(0)', backfaceVisibility: 'hidden'}}
                priority
              />
            </div>
          </div>

          {/* Desktop - Original layout */}
          <div className="hidden lg:flex flex-[2] justify-center">
            <div className="relative w-[800px] h-[600px]">
                <div className="absolute bg-[#fff] rounded-full w-[250px] h-[250px] left-[5%] top-[60%] blur-sm" style={{boxShadow: '0 0 0px rgba(217, 217, 217, 0.3), 0 0 120px rgba(217, 217, 217, 0.2), 0 0 180px rgba(217, 217, 217, 0.1)'}}></div>
              <Image
                src="/home.svg"
                alt="Breakfree App Screenshot"
                width={400}
                height={800}
                className="w-[400px] h-auto absolute top-[40%] left-[30%] transform -translate-x-1/2 relative z-10 next-image-svg"
                style={{transform: 'translateZ(0) translateX(-50%)', backfaceVisibility: 'hidden'}}
                priority
              />
            </div>
          </div>

        </div>
      </section>

      {/* What Is Breakfree Section */}
      <section className="bg-white py-10 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16 mt-20 sm:mt-32 lg:mt-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16">
            {/* Mobile and Tablet - Centered layout */}
            <div className="flex-1 flex flex-col items-center lg:items-start gap-8 lg:hidden">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-[400] text-[#102A43] mb-3 sm:mb-5 lg:mb-4">
                  What Is Breakfree?
                </h2>
                <h3 className="text-sm sm:text-lg lg:text-4xl text-[#7B7979]">
                  Smarter Financial Planning Starts Here
                </h3>
              </div>
              <Image
                src="/managee.svg"
                alt="Breakfree App Features"
                width={320}
                height={640}
                className="w-[280px] sm:w-[250px] lg:w-[320px] h-auto"
              />
              <div className="bg-gray-100 p-8 sm:p-12 lg:p-16 rounded-lg w-full max-w-4xl h-[400px] flex items-center justify-center">
                <p className="text-base sm:text-lg lg:text-2xl text-gray-700 leading-relaxed text-center">
                Breakfree brings together everything you need to manage your finances account aggregation, budgeting, goal setting, investment tracking, and loan services powered by intelligent AI insights.

                <br /><br />

                Whether you&apos;re managing bills, sending money to friends, investing, or securing health coverage Breakfree adapts to every part of your financial journey.
                </p>
              </div>
            </div>
            
            {/* Desktop - Original layout */}
            <div className="hidden lg:flex flex-1">
              <div className="flex flex-col items-start gap-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-6xl font-[400] text-[#102A43] mb-4">
                    What Is Breakfree?
                  </h2>
                  <h3 className="text-xl sm:text-2xl lg:text-4xl text-[#7B7979]">
                    Smarter Financial Planning Starts Here
                  </h3>
                </div>
                <Image
                  src="/managee.svg"
                  alt="Breakfree App Features"
                  width={320}
                  height={640}
                  className="w-[200px] sm:w-[250px] lg:w-[390px] h-auto ml-8"
                />
              </div>
            </div>
            <div className="hidden lg:flex flex-1">
              <div className="bg-gray-100 p-16 rounded-lg mb-8 w-[95vh] max-w-6xl mt-40 h-[500px] flex items-center justify-center">
                <p className="text-2xl text-gray-700 leading-relaxed text-center">
                Breakfree brings together everything you need to manage your finances account aggregation, budgeting, goal setting, investment tracking, and loan services powered by intelligent AI insights.

                <br /><br />

                Whether you&apos;re managing bills, sending money to friends, investing, or securing health coverage Breakfree adapts to every part of your financial journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built for Ambitious Professionals Section */}
      <section className="bg-[#F8FBFF] py-10 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-[400] text-[#102A43] text-center mb-8 sm:mb-12 lg:mb-16">
            Built for Ambitious Professionals
          </h2>
          {/* Mobile and Tablet - Centered layout */}
          <div className="flex flex-col items-center gap-6 sm:gap-8 lg:hidden">
            <div className="flex-1 text-center max-w-4xl">
              <div className="mb-6 sm:mb-8">
                <p className="text-sm sm:text-base lg:text-xl text-[#6C6B6B] mb-4 sm:mb-6 leading-relaxed">
                Breakfree brings together everything you need to manage your finances account aggregation, budgeting, goal setting, investment tracking, and loan services powered by intelligent AI insights.

Whether you&apos;re managing bills, sending money to friends, investing, or securing health coverage Breakfree adapts to every part of your financial journey.
                </p>
                <p className="text-xs sm:text-sm lg:text-lg text-gray-700 leading-relaxed">
                  Whether you&apos;re managing bills, sending money to friends, investing, or securing health coverage Breakfree adapts to every part of your financial journey.
                </p>
              </div>
              
              {/* Interactive Elements */}
              <div className="space-y-3 sm:space-y-4 max-w-sm sm:max-w-md mx-auto">
                {Object.entries(cardData).map(([key, data]) => (
                  <div key={key} className="w-full">
                    <button 
                      onClick={() => setActiveCard(activeCard === key ? null : key)}
                      className="w-full bg-[#102A43] text-white px-4 sm:px-6 py-3 sm:py-4 lg:py-7 rounded-lg flex justify-between items-center text-left"
                    >
                      <span className="text-sm sm:text-base">{data.title}</span>
                      <svg 
                        className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 ${activeCard === key ? "rotate-180" : ""}`} 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {activeCard === key && (
                      <div className="mt-3 p-4 bg-gray-50 rounded-lg border-l-4 border-[#102A43]">
                        <p className="text-sm text-gray-700 leading-relaxed">{data.content}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <Image
                src="/noti.svg"
                alt="Professional Features"
                width={300}
                height={600}
                className="w-[225px] ml-6 sm:w-[280px] h-auto"
              />
            </div>
          </div>

          {/* Desktop - Left-Right layout */}
          <div className="hidden lg:flex flex-row items-center gap-16">
            <div className="flex-1">
              <div className="mb-8">
                <p className="text-xl text-[#6C6B6B] mb-6 leading-relaxed">
                Breakfree brings together everything you need to manage your finances account aggregation, budgeting, goal setting, investment tracking, and loan services powered by intelligent AI insights.

Whether you&apos;re managing bills, sending money to friends, investing, or securing health coverage Breakfree adapts to every part of your financial journey.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Whether you&apos;re managing bills, sending money to friends, investing, or securing health coverage Breakfree adapts to every part of your financial journey.
                </p>
              </div>
              
              {/* Interactive Elements */}
              <div className="space-y-4 max-w-md">
                {Object.entries(cardData).map(([key, data]) => (
                  <div key={key} className="w-full">
                    <button 
                      onClick={() => setActiveCard(activeCard === key ? null : key)}
                      className="w-full bg-[#102A43] text-white px-6 py-7 rounded-lg flex justify-between items-center text-left"
                    >
                      <span>{data.title}</span>
                      <svg 
                        className={`w-5 h-5 transition-transform duration-200 ${activeCard === key ? "rotate-180" : ""}`} 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {activeCard === key && (
                      <div className="mt-4 p-5 bg-gray-50 rounded-lg border-l-4 border-[#102A43]">
                        <p className="text-gray-700 leading-relaxed">{data.content}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative w-full h-[600px]">
                <Image
                  src="/noti.svg"
                  alt="Professional Features"
                  width={300}
                  height={600}
                  className="w-[400px] h-auto absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="relative py-10 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-[400] text-[#102A43] mb-8 sm:mb-12 lg:mb-16 text-center">
            Core Features <br /> What Breakfree Offers You
          </h2>
        </div>
          
        {/* Dark Blue Curved Background with Content - Full Width (Horizontal scroll with identical slides) */}
        <div className="overflow-x-auto overflow-y-hidden snap-x snap-mandatory w-full no-scrollbar">
          <div className="flex">
            {Array.from({ length: 7 }).map((_, index) => (
              <div key={index} className="min-w-full snap-start">
                <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center px-4 sm:px-8 lg:px-16 mt-2 sm:mt-6 lg:mt-30 w-full">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1725 716" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="861" cy="865.5" rx="913" ry="864.5" transform="rotate(3.06428 861 865.5)" fill="#102A43"/>
                  </svg>
                  <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-center lg:justify-between">
                    {/* Mobile and Tablet - Centered Layout */}
                    <div className="relative flex flex-col items-center text-center lg:hidden gap-3">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-[300] text-white leading-tight  ">
                        {coreFeatureTitles[index].map((line, i) => (
                          <span key={i}>
                            {line}
                            {i < coreFeatureTitles[index].length - 1 && <><br /> </>}
                          </span>
                        ))}
                      </h3>
                      <Image
                        src={coreFeatureSvgs[index]}
                        alt="Core Features"
                        width={200}
                        height={400}
                        className={`${index === 1 ? "w-[210px] sm:w-[250px] h-auto" : "w-[210px] sm:w-[250px] h-auto ml-55 transform -translate-x-1/2"}`}
                      />
                      <button className="bg-[#D9D9D9] text-[#102A43] w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg mb-36 -mt-10 ml-48">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>

                    {/* Desktop - Original Layout */}
                    <div className="hidden lg:flex items-center w-full">
                      {/* Left Side - Text */}
                      <div className="flex-1 flex justify-end">
                        <h3 className="text-4xl font-[300] text-white leading-tight text-right mt-40">
                          {coreFeatureTitles[index].map((line, i) => (
                            <span key={i}>
                              {line}
                              {i < coreFeatureTitles[index].length - 1 && <><br /> </>}
                            </span>
                          ))}
                        </h3>
                      </div>
                      
                      {/* Center - Mobile Phone */}
                      <div className="flex-2 flex justify-center">
                  <Image
                          src={coreFeatureSvgs[index]}
                          alt="Core Features"
                          width={200}
                          height={400}
                          className="w-[150px] sm:w-[200px] lg:w-100 h-auto mb-[40%] lg:ml-26"
                        />
                      </div>
                      
                      {/* Right Side - Navigation Arrow */}
                      <div className="flex-1 flex justify-end items-end mt-39 mr-20">
                        <button className="bg-[#D9D9D9] text-[#102A43] w-12 h-12 rounded-full flex items-center justify-center shadow-lg mr-28">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Breakfree Section */}
      <section className="bg-white py-10 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-[400] text-[#102A43] text-center mb-8 sm:mb-12 lg:mb-16">
            Why Breakfree?
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                icon: (
                  <svg className="w-16 h-16" fill="#102A43" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none"/>
                  </svg>
                ),
                text: "Secure & reliable transactions"
              },
              {
                icon: (
                  <svg className="w-16 h-16" fill="#102A43" viewBox="0 0 24 24">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                ),
                text: "Built for speed and simplicity"
              },
              {
                icon: (
                  <svg className="w-16 h-16" fill="#102A43" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/>
                    <circle cx="8" cy="6" r="1.5" fill="white"/>
                    <circle cx="16" cy="6" r="1.5" fill="white"/>
                    <path d="M10 14h4" stroke="white" strokeWidth="1.5" fill="none"/>
                  </svg>
                ),
                text: "Designed for everyday people"
              },
              {
                icon: (
                  <svg className="w-16 h-16" fill="#102A43" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/>
                    <circle cx="18" cy="6" r="2" fill="white"/>
                  </svg>
                ),
                text: "Backed by smart technology for better money management"
              }
            ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-[#F8FBFF] rounded-full flex items-center justify-center">
                      <div className="text-[#1e3a8a] scale-90 sm:scale-110 lg:scale-125">
                        {feature.icon}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-lg lg:text-xl text-gray-700 font-medium">{feature.text}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Email Signup Section */}
      <section className="bg-[#102A43] py-8 px-4 sm:px-8 lg:px-16 lg:py-4">
        <div className="w-full mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Mobile and Tablet - Centered layout */}
          <div className="flex-1 flex justify-center order-2 lg:order-1 lg:hidden relative">

            <div className="relative flex items-end justify-center h-full">
              <Image
                src="/girl.svg"
                alt="Laptop with Phone"
                width={550}
                height={760}
                className="w-[350px] sm:w-[400px] h-auto relative z-10  object-bottom ml-12" 
              />
            </div>
          </div>

          {/* Desktop - Original layout */}
          <div className="hidden lg:flex flex-[3] justify-center order-1 relative">
    
            <div className="relative flex items-end justify-center h-full w-full">
          <Image
                src="/girl.svg"
                alt="Laptop with Phone"
                width={550}
                height={760}
                className="w-[900px] mr-10 h-auto relative z-10 object-bottom"
              />
            </div>
          </div>
            <div className="flex-1 text-center lg:text-right order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-[400] text-white mb-6 lg:mb-8 leading-tight">
                Be the first to experience financial freedom.
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-white mb-6 lg:mb-8 leading-relaxed text-center lg:text-right">
                At Breakfree, we believe financial apps should work for you, not against you. We&apos;re building a platform that actually listens — because your real experiences shape how we improve, simplify, and innovate.
              </p>
              <div className="space-y-6">
                {/* Three horizontal input boxes */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-2xl mx-auto lg:mx-0">
                  <input
                    type="text"
                    placeholder="Name"
                    className="flex-1 p-3 sm:p-4 rounded-lg bg-white text-black placeholder-gray-500 text-sm sm:text-base"
                  />
                  <input
                    type="tel"
                    placeholder="Phone number"
                    className="flex-1 p-3 sm:p-4 rounded-lg bg-white text-black placeholder-gray-500 text-sm sm:text-base"
                  />
                  <input
                    type="email"
                    placeholder="Email Id"
                    className="flex-1 p-3 sm:p-4 rounded-lg bg-white text-black placeholder-gray-500 text-sm sm:text-base"
                  />
                </div>
                
                {/* Larger text area */}
                <div className="max-w-2xl mx-auto lg:mx-0">
                  <textarea
                    placeholder="Tell us what went wrong or what you wish was better..."
                    rows={4}
                    className="w-full p-3 sm:p-4 rounded-lg bg-white text-black placeholder-gray-500 text-sm sm:text-base resize-none"
                  />
                </div>
                
                <div className="flex items-start gap-3 justify-center lg:justify-end">
                 
                 
                </div>
                <div className="flex justify-center lg:justify-end">
                  <button className="bg-[#1E88E5] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium">
                    Join Breakfree Now
                  </button>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-8">
            <div>
          <Image
                src="/bluelogo.svg"
                alt="Breakfree Logo"
                width={60}
                height={60}
                className="w-16 h-16 sm:w-16 sm:h-16 lg:w-28 lg:h-24 mb-6"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1 max-w-2xl">
              <div>
                <h4 className="font-bold text-[#1e3a8a] mb-4">Products</h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1e3a8a]">Wallet Features</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">Extra Features</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">Why Breakfree</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a8a] mb-4">Features</h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1e3a8a]">Peer-to-Peer</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">Secure Pay</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">AI Insights</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#1e3a8a] mb-4">Contact Us</h4>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="#" className="hover:text-[#1e3a8a]">Email</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">Phone Number</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">Twitter</a></li>
                  <li><a href="#" className="hover:text-[#1e3a8a]">LinkedIn</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col gap-6">
              {/* Payment Methods */}
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-4">We accept all major payment methods</p>
                <div className="flex justify-center items-center gap-4 sm:gap-6 flex-wrap">
                  {/* American Express */}
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="40" rx="4" fill="#006FCF"/>
                    <text x="30" y="25" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="Arial">AMEX</text>
                  </svg>
                  
                  {/* Mastercard */}
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="40" rx="4" fill="white" stroke="#E0E0E0"/>
                    <circle cx="20" cy="20" r="12" fill="#EB001B"/>
                    <circle cx="40" cy="20" r="12" fill="#F79E1B"/>
                    <circle cx="30" cy="20" r="11" fill="#FF5F00"/>
                    <text x="30" y="35" textAnchor="middle" fill="#231F20" fontSize="6" fontFamily="Arial">mastercard</text>
                  </svg>
                  
                  {/* Visa */}
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="40" rx="4" fill="#1A1F71"/>
                    <text x="30" y="25" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Arial">VISA</text>
                  </svg>
                  
                  {/* Visa Electron */}
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="40" rx="4" fill="#1A1F71"/>
                    <text x="30" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="Arial">VISA</text>
                    <text x="30" y="32" textAnchor="middle" fill="white" fontSize="8" fontFamily="Arial">Electron</text>
                  </svg>
                  
                  {/* PayPal */}
                  <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="40" rx="4" fill="#0070BA"/>
                    <text x="30" y="25" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">PayPal</text>
                  </svg>
                </div>
              </div>
              
              <div className="text-center lg:text-right text-gray-600 text-sm">
                <p>Copyright © {new Date().getFullYear()} Breakfree Inc. All rights reserved.</p>
                <div className="mt-2">
                  <a href="#" className="hover:text-[#1e3a8a]">Terms of Service</a> | <a href="#" className="hover:text-[#1e3a8a]">Privacy Policy</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}