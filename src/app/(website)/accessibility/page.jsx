import React from "react";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";

const Accessibility = () => {
  return (
    <div>
      <NavBar />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-7xl text-center font-bold py-10">
          WING ZONE'S ACCESSIBILITY EFFORTS
        </h1>
        <p className="text-2xl py-5 text-justify px-7">
          Wing Zone strives to improve the accessibility and usability of our
          website for all users, including those with disabilities in accordance
          with the American with Disabilities Act.
        </p>
        <p className="text-2xl py-5 text-justify px-7">
          We are always working to improve the accessibility of our website. If
          the format of any material on our website interferes with your ability
          to access the information, please contact us. Our customer care
          department will respond to you and provide you with an alternate
          format of the requested material.
        </p>
        <p className="text-2xl py-5 text-justify px-7">
          To help us respond effectively, indicate the nature of the
          accessibility problem, your preferred format (electronic format,
          standard print, large print, etc.), the web address of the requested
          material, and your full contact information so we are able to reach
          you if questions arise while fulfilling your request.
        </p>
        <p className="text-2xl py-5 text-justify px-7">
          We welcome your comments on how to improve our website’s accessibility
          for users with disabilities. It is our goal to develop a website that
          is accessible to everyone!
        </p>
      </div>
      <Footer />
    </div>
  );
};

export default Accessibility;
