import React from "react";

const GetStarted = ({ showForm, setShowForm }) => {
  return (
    <section id="get-started" className="py-20 bg-gray-860 text-center">
      <h1 className="text-4xl font-bold text-sky-800">Welcome to My Portfolio</h1>
      <p className="text-gray-700 mt-3 text-lg">Let's build something amazing!</p>

      <button
        onClick={() => setShowForm(true)}
        className="mt-6 px-6 py-3 bg-sky-700 text-white rounded-lg shadow hover:bg-sky-800 transition"
      >
        Get Started
      </button>

      {showForm && (
        <div className="mt-10 bg-sky-100 shadow-xl w-full max-w-md mx-auto p-6 rounded-xl">
          <h2 className="text-xl font-semibold text-sky-900 mb-4">Fill In Your Personal Data</h2>

          <form className="space-y-4">

            <div className="text-left">
              <label className="block font-medium mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Masukkan nama..."
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="text-left">
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="text-left">
              <label className="block font-medium mb-1">Phone Number</label>
              <input
                type="tel"
                placeholder="08xxxxx"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-sky-700 text-white rounded-lg hover:bg-sky-800"
            >
              Submit
            </button>
          </form>
        </div>
      )}
    </section>
  );
};

export default GetStarted;