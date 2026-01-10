import React from "react";
import { MessageCircle, Mail } from "lucide-react";

const ContactMe = () => {
  return (
    <section
      id="contact"
      className="py-10 bg-sky-100 scroll-mt-24"
    >
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-sky-800 mb-4">Contact Me</h2>

        <p className="text-lg text-gray-700">
          If you would like to get in touch, please use the contact details below:
        </p>

        <div className="mt-6 space-y-4">

          <div className="flex items-center justify-center space-x-2 text-xl">
            <MessageCircle className="w-6 h-6 text-green-600" />
            <span className="font-semibold">WhatsApp: 089601056499</span>
          </div>

          <div className="flex items-center justify-center space-x-2 text-xl">
            <Mail className="w-6 h-6 text-red-600" />
            <span className="font-semibold">michaelsukagenshin935@gmail.com</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactMe;
