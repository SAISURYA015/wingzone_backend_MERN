import React from "react";

const FranchiseGetStarted = () => {
  return (
    <section className="w-full">
      <div className="max-w-6xl mx-auto flex lg:flex-row flex-col  items-center relative">
        {/* LEFT IMAGE SECTION */}
        <div className=" relative h-150">
          <img
            src="/images/franchise/takestep.png"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/5 flex flex-col justify-between p-10">
            <h2 className="text-white text-4xl text-center font-semibold tracking-widest">
              TAKE THE FIRST STEP TO
            </h2>

            <h1 className="text-[#E7603E] italic text-6xl text-center font-extrabold">
              OWNING THE ZONE
            </h1>
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className=" absolute w-[30%] right-5 bg-[#1CB8DF] px-8 py-4">
          <h3 className="text-black font-semibold mb-2">
            Fill out the form below to begin:
          </h3>

          <form className="space-y-1">
            {[
              "First Name",
              "Last Name",
              "Mail ID",
              "Phone",
              "State",
              "Zip Code",
            ].map((label) => (
              <div key={label}>
                <label className="block text-sm font-semibold pb-1">
                  *{label}
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-black focus:outline-none"
                />
              </div>
            ))}

            <p className="text-xs italic text-black">*required field</p>

            <p className="text-sm font-semibold text-black">
              Liquid Capital Required: ₹50 Lakhs - ₹1.7 Crore
            </p>

            <div className="flex flex-col justify-center items-center px-5">
              <button
                type="submit"
                className="mt-4 border-2 cursor-pointer border-black px-6 py-1 font-bold hover:bg-black hover:text-white transition"
              >
                Get Started
              </button>

              <p className="text-[10px] text-black leading-relaxed py-2 ">
                By entering your information, you are agreeing to receive
                information about Wing Zone via text and email. You can opt-out
                at any time. No mobile information will be shared with third
                parties/affiliates for marketing/promotional purposes.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FranchiseGetStarted;