import { Code, Smartphone, Palette } from "lucide-react";

const services = [
  {
    icon: <Code size={34} />,
    title: "Website Development",
    desc: "Build modern, fast, responsive and easy to use websites.",
  },
  {
    icon: <Smartphone size={34} />,
    title: "Responsive Design",
    desc: "The website displays optimally on all devices: mobile phones, tablets, and laptops.",
  },
  {
    icon: <Palette size={34} />,
    title: "UI/UX Design",
    desc: "Minimalist and contemporary design for better user experience.",
  },
];

const Service = () => {
  return (
    <section id="service" className="py-20 bg-netral-900 text-gray-800 scroll-m-20">
      <div className="container mx-auto px-6 lg:px-20">
        
        <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-14">
          My Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-red-300 rounded-2xl p-8 text-center 
              shadow-sm hover:shadow-md transition transform hover:-translate-y-2"
            >
              <div className="flex justify-center text-gray-900 mb-4">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>

              <p className="text-gray-700">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Service;