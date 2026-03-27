"use client"

import { MoveRight } from "lucide-react";

function Ownthezone() {
  const steps = [
    {
      step: 1,
      title: "Inquiry",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/inquiry.png",
      description:
        "You’ve got a love for chicken wings, you’re looking to start your own business, and you feel like you’d be a great fit for Wing Zone. Great! That’s exactly what we want to hear. After you’ve taken some time to explore our website, learn about our company, and assess the financial requirements, it’s time to get in touch with our franchise development team. Visit our Get Started page and fill out the form. We’ll get in touch with you soon to discuss your interest.",
    },
    {
      step: 2,
      title: "Getting to Know You Call",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/phone.png",
      description:
        "Chemistry matters, so making sure you are a good fit for our company – and we are a good fit for you – is the primary intention of this initial phone discussion. Our team will gauge your interest in our chicken wings franchise, learn about your expectations, and answer any questions you may have. Some areas we will focus on including your timeline of how quickly you want to move, your financial situation, and what is driving you to open up a Wing Zone restaurant.",
    },
    {
      step: 3,
      title: "Validation & Due Diligence",
      image:
        "https://www.wingzonefranchise.com/assets/2023/steps/validation.png",
      description:
        "After the “Getting to Know You” phone call, we’ll give you some time to review the Franchise Disclosure Document (FDD). Our next phone call will dive deeper into your interest and answer any new questions you may have. We’ll also discuss financial ability, available territories, and more.",
    },
    {
      step: 4,
      title: "Financial Qualification",
      image:
        "https://www.wingzonefranchise.com/assets/2023/steps/financial.png",
      description:
        "If you require financing, we’ll review with you the available options and can refer you to one of our financial partners.",
    },
    {
      step: 5,
      title: "Territory Determination",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/pin.png",
      description:
        "We will schedule a conference call with you and, using our analytics and your desired territory, we’ll identify the best search areas to begin site selection. If you haven’t yet done so, check out our Available Territories page to learn more about the areas that are currently open.",
    },
    {
      step: 6,
      title: "Meet the Team",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/meet.png",
      description:
        "Held either remotely or in-person, this event will introduce you to some of our leadership team and people from various departments. This will be a great chance for you to get answers to questions you may have about the daily responsibilities, training, marketing, and more.",
    },
    {
      step: 7,
      title: "Execute Agreement",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/star.png",
      description:
        "Today’s the day you will execute the development agreement! You will also schedule a real estate planning meeting and pay any fees.",
    },
    {
      step: 8,
      title: "Site Selection & Build Out",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/build.png",
      description:
        "It’s time to watch your new Wing Zone restaurant come to life! Throughout every stage of the process, you’ll work alongside our real estate and construction departments. This includes finding the location, negotiating the lease, construction, and getting set up for your opening.",
    },
    {
      step: 9,
      title: "Training",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/training.png",
      description:
        "We want to make sure you can hit the ground running on day one, so we’ll provide in-depth training to ensure you’re fully prepared. Our three-phase program includes both corporate and local restaurant training. We’ll also provide training at your restaurant before, during, and after your opening to ensure that you and your team are ready to deliver exceptional service right from the start.",
    },
    {
      step: 10,
      title: "Grand Opening",
      image: "https://www.wingzonefranchise.com/assets/2023/steps/open.png",
      description:
        "Now that you’ve done the heavy lifting to get approved, find your location, and get your Wing Zone built, let’s start making money! We’ll be there during your opening to help work out any issues that arise and answer any questions you or your team may have. We’ll also celebrate the start of your exciting journey with Wing Zone!",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-4">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-6">
        <h4 className="text-lg font-semibold uppercase tracking-widest">
          Steps to
        </h4>
        <div
              className="animate-right"
              style={{
                WebkitTextStroke: "1px #11b7dd",
                textShadow: "2px 2px 5px rgba(0,0,0,0.6)",
              }}
            >
              <h2 className="text-3xl font-extrabold uppercase mb-2">
                Ownership
              </h2>
              <div className="w-16 h-1 bg-[#E7603E] mb-4 mx-auto"></div>
            </div>
        {/* <h2 className="text-4xl font-extrabold my-4">Ownership</h2> */}
        <p className="text-gray-600 leading-relaxed">
          We’ve simplified the journey to owning a Wing Zone franchise into ten
          clear steps, guiding you from inquiry to grand opening.
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative">
        {/* Center Vertical Line */}
        <div className="hidden lg:block absolute left-1/2 top-0 h-full w-px bg-gray-300" />

        <div className="space-y-10">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className={`flex flex-col lg:flex-row rounded-2xl ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-12`}
            >
              {/* Image Section */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-36 h-auto object-contain"
                />
              </div>

              {/* Content Card */}
              <div className="w-full lg:w-1/2 bg-white shadow-xl rounded-2xl p-4 relative text-sm">
                {/* Timeline Arrow */}
                <div
                  className={`hidden lg:flex absolute top-1/2 transform -translate-y-1/2
                  ${
                    item.step % 2 === 0
                      ? "-right-5.5" // Even → right side
                      : "-left-5.5" // Odd → left side
                  }
                `}
                >
                  <MoveRight
                    size={22}
                    strokeWidth={2.5}
                    className={`text-red-500 ${
                      item.step % 2 === 0 ? "rotate-180" : ""
                    }`}
                  />
                </div>

                <h3 className="text-red-500 font-bold uppercase">
                  Step {item.step}
                </h3>

                <h4 className="text-2xl font-bold ">{item.title}</h4>

                <p className="text-gray-700 leading-relaxed text-justify">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ownthezone;