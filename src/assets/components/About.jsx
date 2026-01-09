import heroImg from "../myphoto.jpg"; 

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#dff1fc] scroll-m-20">
      <div className="container mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-14">

        {/* LEFT TEXT */}
        <div className="max-w-xl space-y-6 text-center lg:text-left">
          <h2 className="text-3xl lg:text-4xl font-bold text-sky-800 animate-fadeSlide">
            About Me
          </h2>

          <p
            className="text-sky-900 leading-relaxed text-base lg:text-lg animate-fadeSlide"
            style={{ animationDelay: "0.2s" }}
          >
            Hello! My name is <span className="font-semibold">Michael</span>.
            I’m a beginner web developer who loves creating clean, modern,
            and responsive websites.
          </p>

          <p
            className="text-sky-900 leading-relaxed text-base lg:text-lg animate-fadeSlide"
            style={{ animationDelay: "0.4s" }}
          >
            I enjoy learning new tools, experimenting with UI designs, and
            building projects that help me grow my skills.
          </p>
        </div>

        {/* IMAGE */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={heroImg}
            alt="About Profile"
            className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 object-cover shadow-xl animate-fadeSlide rounded-xl"
            style={{ animationDelay: "0.6s" }}
          />
        </div>

      </div>
    </section>
  );
}