import React, { useState, useEffect } from "react";
import heroImg from "../myimage.png"; 

const Hero = ({ setShowForm }) => {  
  const fullName = "Michael";
  const [displayName, setDisplayName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const fullTitle = "Website Development";
  const [displayTitle, setDisplayTitle] = useState("");
  const [isDeletingTitle, setIsDeletingTitle] = useState(false);

  useEffect(() => {
    let timeout;
    const typeSpeed = 360;
    const deleteSpeed = 60;
    const holdDelay = 900;

    if (!isDeleting && displayName.length < fullName.length) {
      timeout = setTimeout(() => {
        setDisplayName(fullName.slice(0, displayName.length + 1));
      }, typeSpeed);
    } else if (!isDeleting && displayName.length === fullName.length) {
      timeout = setTimeout(() => setIsDeleting(true), holdDelay);
    } else if (isDeleting && displayName.length > 0) {
      timeout = setTimeout(() => {
        setDisplayName(fullName.slice(0, displayName.length - 1));
      }, deleteSpeed);
    } else if (isDeleting && displayName.length === 0) {
      timeout = setTimeout(() => setIsDeleting(false), 300);
    }

    return () => clearTimeout(timeout);
  }, [displayName, isDeleting]);

  useEffect(() => {
    let timeout;
    const typeSpeed = 95;
    const deleteSpeed = 50;
    const holdDelay = 900;

    if (!isDeletingTitle && displayTitle.length < fullTitle.length) {
      timeout = setTimeout(() => {
        setDisplayTitle(fullTitle.slice(0, displayTitle.length + 1));
      }, typeSpeed);
    } else if (!isDeletingTitle && displayTitle.length === fullTitle.length) {
      timeout = setTimeout(() => setIsDeletingTitle(true), holdDelay);
    } else if (isDeletingTitle && displayTitle.length > 0) {
      timeout = setTimeout(() => {
        setDisplayTitle(fullTitle.slice(0, displayTitle.length - 1));
      }, deleteSpeed);
    } else if (isDeletingTitle && displayTitle.length === 0) {
      timeout = setTimeout(() => setIsDeletingTitle(false), 300);
    }

    return () => clearTimeout(timeout);
  }, [displayTitle, isDeletingTitle]);

  return (
    <section id="home" className="scroll-m-20 bg-[#dff1fc] py-20">
      <div className="container mx-auto px-6 lg:px-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-14">
       
        <div className="max-w-xl text-center lg:text-left space-y-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-sky-900 leading-tight">
            Create your own website <br /> by ordering our services
          </h1>

          <p className="text-gray-700 text-base lg:text-lg">
            Professional and affordable website development services.
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center bg-sky-600 text-white px-6 py-3 rounded-xl 
            hover:bg-sky-700 transition text-base font-medium"
          >
            Get Started
          </button>

          <div className="pt-4 space-y-1">
            <p className="text-lg font-semibold text-sky-700 min-h-[28px] transition-opacity duration-200">
              {displayName}
            </p>

            <p className="text-md text-gray-600 min-h-[24px] transition-opacity duration-200">
              {displayTitle}
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={heroImg}
            alt="Hero Illustration"
            className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 object-cover rounded-full drop-shadow-xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;