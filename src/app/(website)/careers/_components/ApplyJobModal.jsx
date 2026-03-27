"use client";

import { useState } from "react";

export default function ApplyJobModal({ jobTitle }) {
  const [open, setOpen] = useState(false);
  const [fileName, setFileName] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    comments: "",
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);

    alert("Application Submitted ✅");
    setOpen(false);
  };

  return (
    <>
      {/* Apply Button */}
      <button
        onClick={() => setOpen(true)}
        className="bg-amber-600 text-white px-4 py-2 cursor-pointer"
      >
        Apply
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded-lg relative">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 cursor-pointer"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-4">Apply for {jobTitle}</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                <input
                  name="firstName"
                  placeholder="First Name"
                  className="w-1/2 border p-2"
                  onChange={handleChange}
                  required
                />
                <input
                  name="lastName"
                  placeholder="Last Name"
                  className="w-1/2 border p-2"
                  onChange={handleChange}
                  required
                />
              </div>

              <input
                name="phone"
                placeholder="Phone Number"
                className="w-full border p-2"
                onChange={handleChange}
                required
              />

              <textarea
                name="comments"
                placeholder="Comments"
                className="w-full border p-2"
                onChange={handleChange}
              />

              <input
                type="file"
                name="resume"
                className="hidden"
                id="resumeUpload"
                onChange={(e) => {
                  const file = e.target.files[0];
                  setForm({ ...form, resume: file });
                  setFileName(file ? file.name : "");
                }}
                accept=".pdf,.doc,.docx"
              />

              <label
                htmlFor="resumeUpload"
                className="block w-fit border p-2 r    ounded cursor-pointer bg-gray-100 text-gray-600"
              >
                {fileName ? fileName : "Upload Resume"}
              </label>
              

              <button className="w-full bg-[#E7603E] text-white py-2 cursor-pointer">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
