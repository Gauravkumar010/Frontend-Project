import React from "react";
import cardimg1 from "../assets/CMS1.png";
import cardimg2 from "../assets/CMS2.png";
import cardimg3 from "../assets/CMS3.png";
import cardimg4 from "../assets/CMS4.png";

function Frame() {
  return (
    <div>
      <section className="py-8 bg-white">
        {/* Section Tag */}
        <div className="text-center mb-6">
          <span className="bg-[#fde1e6] text-black px-4 py-2  text-sm font-semibold">
            What You Get
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-center text-2xl md:text-3xl font-semibold text-gray-900 mb-12">
          You’re Not Just Another Applicant And Your Resume Shouldn’t Look Like
          One
        </h2>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-5 ">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-md p-3 text-left hover:shadow-lg transition">
            <img src={cardimg1} alt="Resume" className="w-xl h-52" />
            <h3 className="text-lg font-semibold mb-2">
              A Resume That Passes ATS Filters
            </h3>
            <p className="text-black text-sm">
              Get a professionally written, keyword-optimized resume that lands
              in recruiter inboxes—not rejection piles.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-left hover:shadow-lg transition">
            <img src={cardimg2} alt="Cover Letter" className="w-xl h-52" />
            <h3 className="text-lg font-semibold mb-2">
              A Cover Letter That Gets Read
            </h3>
            <p className="text-black text-sm">
              Stand out with a cover letter that speaks directly to the role and
              reflects your strengths.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-left hover:shadow-lg transition">
            <img
              src={cardimg3}
              alt="LinkedIn Profile"
              className="w-xl h-52"
            />
            <h3 className="text-lg font-semibold mb-2">
              A LinkedIn Profile That Works For You
            </h3>
            <p className="text-black text-sm">
              Attract the right eyes, start conversations, and show up in
              recruiter searches.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-left hover:shadow-lg transition">
            <img
              src={cardimg4}
              alt="Interview Confidence"
              className="w-xl h-52"
            />
            <h3 className="text-lg font-semibold mb-2">Interview Confidence</h3>
            <p className="text-black text-sm">
              Interview preparation with real HR professionals so you speak
              clearly, confidently, and convincingly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Frame;
