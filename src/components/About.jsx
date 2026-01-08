import { Award, Check, MoveRight } from "lucide-react";
import image from "/web.png";
import image1 from "/image1.png";
import image2 from "/image2.png";
import image3 from "/image3.png";
import imageLast from "/last-image.png";


const About = () => {
  

  return (
    <div>
      <div className="bg-black p-5 rounded-xl mt-3">
        <div className="text-[12rem] font-bold text-white mt-2 ">ABOUT</div>
        <div className="flex gap-5 justify-around mt-10">
          <div className="w-full bg-black text-center">
            <img src={image} alt="image" />
          </div>
          <div className=" w-full gap-x-10">
            <h1 className="text-white text-7xl">
              Welcome to my Creative World
            </h1>
            <p className="text-white font-bold mt-10">
              My journey into the world of design began during my college years,
              where I was captivated by the intersection of creativity and
              technology. Inspired by the power of visual storytelling, I
              pursued a degree in B.Des and honed my skills in various design
              disciplines. <br />
              <br />
              Today, I am driven by the belief that great design is not just
              about aesthetics; it’s about creating meaningful connections
              between brands and their audiences.
            </p>
            <div className="bg-[#5EBB2B]  flex   justify-center items-center w-80 mt-20 relative p-2  rounded-full">
              <MoveRight
                className="  absolute  top-0 left-5 flex justify-center items-center 
            mt-3  "
              />
              <button className="  text-2xl ">Download Resume</button>
            </div>
          </div>
        </div>
      </div>

      {/* second section */}
      <div className=" flex justify-between items-cenetr p-12">
        <div className="w-5/12 space-y-3 mt-5">
          <p className="flex items-center text-3xl border w-60 justify-center rounded-full  gap-2 px-5">
            <span className="h-4 w-4 bg-lime-500 rounded-full"></span>
            Experience
          </p>

          <h1 className="font-bold text-7xl">My Work Experience</h1>
        </div>
        <div className="space-y-5 text-2xl">
          <p className="flex justify-between items-center gap-40">
            <span>Product Designer</span>
            <span className="flex flex-col">
              <span>Cool cruft</span>
              <span>Nov 2023-Now</span>
            </span>
          </p>
          <div className="h- w-full border"></div>
          <p className="flex justify-between items-center gap-40">
            <span>Product Designer</span>
            <span className="flex flex-col">
              <span>Cool cruft</span>
              <span>Nov 2023-Now</span>
            </span>
          </p>
          <div className="h- w-full border"></div>
          <p className="flex justify-between items-center gap-40">
            <span>Product Designer</span>
            <span className="flex flex-col">
              <span>Cool cruft</span>
              <span>Nov 2023-Now</span>
            </span>
          </p>
          <div className="h- w-full border"></div>
          <p className="flex justify-between items-center gap-40">
            <span>Product Designer</span>
            <span className="flex flex-col">
              <span>Cool cruft</span>
              <span>Nov 2023-Now</span>
            </span>
          </p>
          <div className="h- w-full border"></div>
        </div>
      </div>

      {/* third section */}

      <div className="bg-black py-30 rounded-xl">
        <div className="flex flex-col justify-center items-center px-10 text-white">
          <p className="  border w-30 flex justify-around items-center px-2 rounded-full  ">
            <span className="h-2 w-2 bg-lime-500 rounded-full"></span>
            MY WORLD
          </p>
          <h1 className="text-8xl  text-center ">
            When I am not Working <br /> I am Travelling
          </h1>
        </div>
        <div className="grid grid-cols-4 gap-3 mt-25 px-5">
          <img src={image1} alt="image" className="rounded-xl" />
          <img src={image2} alt="image" className="rounded-xl" />
          <img src={image3} alt="image" className="rounded-xl" />
          <img src={imageLast} alt="image" className="rounded-xl" />
        </div>
      </div>

      {/* fourth section */}

      <div className="mb-25">
        <div>
          <div className="flex gap-20  py-25 px-5">
            <div className="w-7/12 space-y-3 mt-5">
              <p className="flex items-center text-2xl border w-60 justify-center rounded-full  gap-2">
                <span className="h-4 w-4 bg-lime-500 rounded-full"></span>
                Experience
              </p>

              <h1 className="font-bold text-7xl">My Design Philosophy</h1>
            </div>

            <div className=" w-full gap-x-10 space-y-3">
              <p className="text-xl">
                Today, I am driven by the belief that great design is not just
                about aesthetics; it’s about creating meaningful connections
                between brands and their audiences. I am committed to continuous
                learning and innovation, ensuring that my designs not only look
                great but also deliver results.
              </p>
              <div>
                <p className="flex gap-2 font-bold">
                  <Check className="border rounded-full text-white bg-lime-500" />
                  Crafting Purposeful Experiences
                </p>
                <p className="flex gap-2 font-bold">
                  <Check className="border rounded-full text-white bg-lime-500" />
                  User-Centric Approach
                </p>
                <p className="flex gap-2 font-bold">
                  <Check className="border rounded-full text-white bg-lime-500" />
                  nnovation and Adaptability
                </p>
                <p className="flex gap-2 font-bold">
                  <Check className="border rounded-full text-white bg-lime-500" />
                  Collaboration and Communication
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="flex flex-col-4 justify-around ">
            <div className="hover:animate-pulse  flex flex-col items-center justify-center p-5 px-10 rounded-2xl shadow-2xl ">
              <Award />
              <h1 className="font-bold text-xl">Awwwards</h1>
              <p>Site of the day</p>
            </div>
            <div className="hover:animate-pulse  flex flex-col items-center justify-center p-5 px-10 rounded-2xl shadow-2xl ">
              <Award />
              <h1 className="font-bold text-xl">CSS Design Award</h1>
              <p>CSS Ninja</p>
            </div>
            <div className="hover:animate-pulse   flex flex-col items-center justify-center p-5 px-10 rounded-2xl shadow-2xl ">
              <Award />
              <h1 className="font-bold text-xl">CSS Design Award</h1>
              <p>CSS Champion</p>
            </div>
            <div className="hover:animate-pulse   flex flex-col items-center justify-center p-5 px-10 rounded-2xl shadow-2xl ">
              <Award />
              <h1 className="font-bold text-xl">Awwwards</h1>
              <p>Site of the day</p>
            </div>
          </div>
        </div>
      </div>

    
    </div>
  );
};

export default About;
