import React from 'react'
import img from "../assets/Group.png"
import frame1 from "../assets/Frame1.png"
import frame2 from "../assets/Frame2.png"

function Hero() {
  return (
    <div>
          <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-[linear-gradient(to_right,#FECDD5_0%,#FFD8DF_55%,#FFE2E7_100%)]">
      {/* Left Content */}
      <div className="text-left p-6 max-w-lg">
        <h1 className="text-4xl pl-0 font-bold leading-snug">
          Your Resume{" "}
          <br/>
          <span className="text-red-500 underline decoration-double" style={{ textDecorationStyle: "curve", textDecorationColor: "red" }}>Deserves A Yes</span>
           {"  "} Let’s
          <br/>
          <span> Make It Happen</span>
          
       
        </h1>

        <p className="text-black mt-4 text-left  text-sm leading-relaxed">
          If Your Resume Isn’t Getting Responses, It’s Time For An Upgrade. <br />
          Get An ATS-Optimized Resume Crafted By HR Experts To Help You Land More
          Interviews. Our Resumes Are Designed To Get Your Foot In The Door And
          Place Your Name At The Top Of The Shortlist.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex space-x-4">
          <button className="px-6 py-2 bg-white text-red-500 border border-red-500 rounded-full font-medium shadow hover:bg-red-500 hover:text-white transition">
            RESUME PACKAGES
          </button>
          <button className="px-6 py-2 bg-red-500 text-white rounded-full font-medium shadow hover:bg-red-600 transition">
            CONTACT US
          </button>
        </div>
      </div>

      {/* Right Content (Image + Cards) */}
      <div className="relative bottom-0  mb-0 md:mt-0">
        {/* Main Image */}
         <img
    src={img}
    alt="Student"
className="mt-0 mb-[calc(var(--spacing)*-21)] p-5 bottom-0 h-[544px] w-[498px] object-cover"
  
/>
        {/* Rating Card */}
        <div className="absolute bottom-22 right-60 bg-white shadow-md  rounded-lg flex items-center space-x-2">
            <img src={frame1} className=" h-[-171px] w-[320px]" alt="Frame" />
        </div>

        {/* Info Card */}
        <div className="absolute bottom-[-30px] right-0 bg-white shadow-md rounded-lg flex items-center space-x-3">
          <img
            src={frame2}
            alt="Resume Icon"
            className="h-[103px] w-[220px]"
          />
         
        </div>
      </div>
    </section>
    </div>
  )
}

export default Hero