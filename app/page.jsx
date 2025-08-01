import Image from "next/image";
import Fade from "@/components/Fade";
import bgImage from "@/public/assets/fooood.jpg";
import bgImage2 from "@/public/assets/food2.jpg";
import bgImage3 from "@/public/assets/food3.jpg";
import bgImage1 from "@/public/assets/food1.avif";

export const metadata = {
  title: "Zenko | Corporate Catering in Manhattan",
  description:
    "Premium catering services for corporate events in the heart of Manhattan",
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-6 brightness-95">
        <Image
          src={bgImage}
          alt="Zenko catering presentation"
          fill
          className="object-cover"
          priority
        />
        <div className="bg-[#A0A09F] border border-gray-300 p-10 rounded-md max-w-xl text-center space-y-6 relative z-10">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-light">
            Corporate Catering in the Heart of Manhattan
          </h1>
          <button className="px-6 py-3 bg-white border border-black text-[#A0A09F] text-sm font-medium hover:bg-black hover:text-white transition">
            ORDER HERE
          </button>
        </div>
      </div>
      {/* Rest of your home page sections... */}
      {/* Quality Section */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <Fade>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide">
              QUALITY INGREDIENTS. TOP TALENT. GENUINE HOSPITALITY.
            </h2>
            <p className="text-base sm:text-lg text-gray-700 font-light">
              Zenko is a boutique food and beverage firm located in the heart of
              midtown Manhattan. We are passionate about the creation of our
              menus, where our food comes from, and the hospitality we show to
              our clients, our vendors, and to each other.
            </p>
          </Fade>
          <button className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition text-lg">
            About Us
          </button>
        </div>
      </section>
      <section className="flex flex-col md:flex-row min-h-[70vh] w-full">
        {/* Text Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-[#2B2B2B] text-white p-10 min-h-[50vh] md:min-h-0">
          <div className="text-center space-y-6 max-w-md">
            <Fade>
              {" "}
              <h2 className="text-3xl sm:text-3xl font-medium m-3">
                CONFERENCE & MEETING CATERING
              </h2>
              <p className="text-base sm:text-lg text-gray-200">
                We offer both classic buffet style or individually boxed meals.
              </p>
              <button className="px-6 py-3 m-5 bg-white text-[#2B2B2B] hover:bg-[#5b5959] hover:text-white transition">
                See More
              </button>
            </Fade>
          </div>
        </div>

        {/* Image Section */}
        <div
          className="w-full md:w-1/2 min-h-[50vh] md:min-h-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage1.src})` }}
        ></div>
      </section>
      {/* Catering Section */}
      <section className="flex flex-col md:flex-row min-h-[70vh] w-full">
        {/* Image Section */}
        <div
          className="w-full md:w-1/2 min-h-[50vh] md:min-h-0 bg-cover bg-center order-2 md:order-1 "
          style={{ backgroundImage: `url(${bgImage.src})` }}
        ></div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-[#2B2B2B] text-white p-10 min-h-[50vh] md:min-h-0   order-1 md:order-2">
          <div className="text-center space-y-6 max-w-md">
            <Fade>
              {" "}
              <h2 className="text-2xl m-5 sm:text-4xl font-medium">
                CONFERENCE & MEETING CATERING
              </h2>
              <p className="text-base sm:text-lg text-gray-200">
                We offer both classic buffet style or individually boxed meals.
              </p>
              <button className="px-6 py-3 m-5 bg-white text-[#2B2B2B] hover:bg-[#5b5959] hover:text-white transition">
                See More
              </button>
            </Fade>
          </div>
        </div>
      </section>
      <section className="flex flex-col md:flex-row min-h-[70vh] w-full">
        {/* Text Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-[#2B2B2B] text-white p-10 min-h-[50vh] md:min-h-0">
          <div className="text-center space-y-6 max-w-md">
            <Fade>
              {" "}
              <h2 className="text-2xl sm:text-3xl font-light">
                CONFERENCE & MEETING CATERING
              </h2>
              <p className="text-base sm:text-lg text-gray-200">
                We offer both classic buffet style or individually boxed meals.
              </p>
              <button className="px-6 py-3 bg-white text-[#2B2B2B] hover:bg-[#5b5959] hover:text-white transition">
                See More
              </button>
            </Fade>
          </div>
        </div>

        {/* Image Section */}
        <div
          className="w-full md:w-1/2 min-h-[50vh] md:min-h-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage2.src})` }}
        ></div>
      </section>
      {/* Catering Section */}
      <section className="flex flex-col md:flex-row min-h-[70vh] w-full">
        {/* Image Section */}
        <div
          className="w-full md:w-1/2 min-h-[50vh] md:min-h-0 bg-cover bg-center order-2 md:order-1 "
          style={{ backgroundImage: `url(${bgImage3.src})` }}
        ></div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-[#2B2B2B] text-white p-10 min-h-[50vh] md:min-h-0   order-1 md:order-2">
          <div className="text-center space-y-6 max-w-md">
            <Fade>
              {" "}
              <h2 className="text-2xl sm:text-3xl font-light">
                CONFERENCE & MEETING CATERING
              </h2>
              <p className="text-base sm:text-lg text-gray-200">
                We offer both classic buffet style or individually boxed meals.
              </p>
              <button className="px-6 py-3 bg-white text-[#2B2B2B] hover:bg-[#5b5959] hover:text-white transition">
                See More
              </button>
            </Fade>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
