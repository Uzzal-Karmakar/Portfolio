import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import React from "react";

const Contact = () => {
  return (
    <div className="mb-10">
      <div className="mb-10 bg-black text-white px-10 mt-5 rounded-xl">
        <div className="font-sm text-[12rem] py-10">CONTACT</div>
        {/* first section */}
        <div className="flex gap-15 ">
          <div className="space-y-5">
            <p className="flex items-center text-3xl border w-55 justify-center rounded-full  gap-2 px-5">
              <span className="h-4 w-4 bg-lime-500 rounded-full"></span>
              Book a call
            </p>
            <h1 className="font-bold text-8xl">I'd love to hear from you!</h1>
          </div>

          <div className=" w-full space-y-5 px-2">
            <div className="flex flex-col space-y-2">
              <label className="font-bold text-xl">
                Name <span className="text-red-500">*</span>
              </label>
              <input type="text" className="border h-8 w-full rounded-xl" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="font-bold text-xl">
                E-mail Address<span className="text-red-500">*</span>
              </label>
              <input type="text" className="border h-8 w-full rounded-xl" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="font-bold text-xl">
                Your Budget<span className="text-red-500">*</span>
              </label>
              <input type="text" className="border h-8 w-full rounded-xl" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="font-bold text-xl">
                Description<span className="text-red-500">*</span>
              </label>
              <input type="text" className="border h-40 w-full rounded-xl" />
            </div>
            <button className="btn btn-warning text-xl">Submit</button>
          </div>
        </div>
        <div className="flex justify-around py-25 gap-10">
          <div className="text-center space-y-5  p-5 rounded-xl shadow-xl w-6/12 py-10 bg-gray-900">
            <p className="text-2xl font-bold ">Email Me</p>
            <h1 className="text-2xl">
              <u>hello@wilsonbrock.com</u>
            </h1>
          </div>
          <div className="space-y-5 flex flex-col text-center p-5 rounded-xl shadow-xl  justify-center items-center w-6/12 py-10 bg-gray-900">
            <p className="text-2xl font-bold">Find Me</p>
            <div className="flex gap-5">
              <a
                href="#"
                className="border rounded-full p-4 bg-green-500 text-white"
              >
                <Facebook />
              </a>
              <a
                href="#"
                className="border rounded-full p-4 bg-green-500 text-white"
              >
                <Twitter />
              </a>
              <a
                href="#"
                className="border rounded-full p-4 bg-green-500 text-white"
              >
                <Linkedin />
              </a>
              <a
                href="#"
                className="border rounded-full p-4 bg-green-500 text-white"
              >
                <Instagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* second div */}
      <div className="flex justify-around gap-20">
        <div className="space-y-5 w-5/12">
          <p className="flex items-center text-3xl border w-55 justify-center rounded-full  gap-2 px-5">
            <span className="h-4 w-4 bg-lime-500 rounded-full"></span>
            FAQ
          </p>
          <h1 className="font-bold text-8xl">Questions & Answers</h1>
        </div>
        <div>
          <div className="space-y-5 text-xl">
            <h1 className="text-4xl">What services do you offer?</h1>
            <p className="flex justify-between items-center gap-40 text-lg ">
              I offer a range of services including web design, front-end
              development, UX/UI design, responsive design, e-commerce
              solutions, and brand identity creation. Visit my Services page for
              a detailed overview.
            </p>
            <div className="h- w-full border"></div>
            <p className="flex  flex-col gap-2">
              <span className="text-3xl">
                How do you approach a new project
              </span>

              <span className="text-lg">
                I offer a range of services including web design, front-end
                development, UX/UI design, responsive design, e-commerce
                solutions, and brand identity creation. Visit my Services page
                for a detailed overview.
              </span>
            </p>
            <div className="h- w-full border"></div>
            <p className="flex  flex-col gap-2">
              <span className="text-3xl">What is your project timeline?</span>

              <span className="text-lg">
                I offer a range of services including web design, front-end
                development, UX/UI design, responsive design, e-commerce
                solutions, and brand identity creation. Visit my Services page
                for a detailed overview.
              </span>
            </p>
            <div className="h- w-full border"></div>
            <p className="flex  flex-col gap-2">
              <span className="text-3xl">How much do your services cost?</span>

              <span className="text-lg">
                I offer a range of services including web design, front-end
                development, UX/UI design, responsive design, e-commerce
                solutions, and brand identity creation. Visit my Services page
                for a detailed overview.
              </span>
            </p>
            <div className="h- w-full border"></div>
            <p className="flex  flex-col gap-2">
              <span className="text-3xl">What platforms do you work with?</span>

              <span className="text-lg">
                I offer a range of services including web design, front-end
                development, UX/UI design, responsive design, e-commerce
                solutions, and brand identity creation. Visit my Services page
                for a detailed overview.
              </span>
            </p>
            <div className="h- w-full border"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
