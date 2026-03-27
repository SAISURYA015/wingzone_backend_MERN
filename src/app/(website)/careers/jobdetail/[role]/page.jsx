import React from "react";
import NavBar from "../../../_components/NavBar";
import ApplyJobModal from "../../_components/ApplyJobModal";

const jobs = [
  {
    slug: "kitchen-production-manager",
    title: "Kitchen Production Manager",
    location: "Hyderabad",
    desc: "The Kitchen Production Manager at Wing Zone is responsible foroverseeing daily kitchen operations, ensuring consistent food quality, maintaining hygiene standards, managing kitchen staff, and optimizing production efficiency. This role plays a critical part in delivering high-quality chicken wings and menu items while maintaining speed and cost control...",
    date: "25-03-26",
  },
  {
    slug: "line-cook",
    title: "Line Cook",
    location: "Bangalore",
    desc: "Prepare food items efficiently.",
    date: "28-03-26",
  },
];

const Jobdetail = async ({ params }) => {
  const { role } = await params; // ✅ FIX

  console.log("ROLE:", role);

  const job = jobs.find((j) => j.slug === role);

  if (!job) {
    return <div>Job not found </div>;
  }

  return (
    <div>
      <NavBar active="careers" />
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-gray-200 rounded-md p-6">
          <h2 className="text-2xl font-bold text-[#E7603E] mb-2">
            {job.title}
          </h2>
          <p className="text-sm text-gray-600 mb-2">📍 {job.location}</p>
          <div className="py-2">
            <h2 className="text-xl font-semibold mb-2">Role Overview</h2>
            <p className="text-sm text-gray-700 mb-4">{job.desc}</p>
          </div>

           {/* Responsibilities */}
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Key Responsibilities</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Manage daily kitchen operations and workflow</li>
            <li>Ensure food quality, taste, and consistency</li>
            <li>Supervise kitchen staff and schedules</li>
            <li>Maintain hygiene and food safety standards</li>
            <li>Handle inventory and reduce wastage</li>
            <li>Optimize production efficiency</li>
          </ul>
        </section>

        {/* Skills */}
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Required Skills</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>QSR / Cloud Kitchen experience</li>
            <li>Team management & leadership</li>
            <li>Food safety & hygiene knowledge</li>
            <li>Inventory and cost control</li>
            <li>Ability to work under pressure</li>
          </ul>
        </section>

        {/* Qualifications */}
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Qualifications</h2>
          <p className="text-gray-700">
            Diploma/Degree in Hotel Management with 3–6 years of experience in
            kitchen operations.
          </p>
        </section>


          <p className="text-sm text-gray-500">Posted on: {job.date}</p>

          <div className="py-2">
            <ApplyJobModal jobTitle={job.title} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobdetail;
