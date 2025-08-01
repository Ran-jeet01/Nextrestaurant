"use client";
import Image from "next/image";
import Fade from "@/components/Fade";
import Juice from "@/public/assets/juice.jpg";
import Square from "@/public/assets/square.jpg";



export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-[50vh] md:min-h-[62.5vh] flex items-center justify-center px-4 mb-8 md:mb-12">
        <Image
          src={Juice}
          alt="Zenko catering services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="text-center text-white z-10 px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-widest my-4 md:my-6">
            Services
          </h1>
        </div>
      </div>

      {/* Services Grid */}
      <div className="min-h-[50vh] md:min-h-[62.5vh] flex justify-center mb-12 md:mb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Card 1 - Catering */}
          <div className="text-center group cursor-pointer">
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={Square}
                alt="Catering Services"
                fill
                className="object-cover group-hover:brightness-75 transition duration-300"
              />
            </div>
            <p className="bg-[#2B2B2B] text-white text-lg sm:text-xl md:text-2xl font-light py-4 md:py-6 flex items-center justify-center group-hover:bg-[#A0A09F] transition duration-300">
              CATERING
            </p>
          </div>

          {/* Card 2 - Events */}
          <div className="text-center group cursor-pointer">
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={Square}
                alt="Event Services"
                fill
                className="object-cover group-hover:brightness-75 transition duration-300"
              />
            </div>
            <p className="bg-[#2B2B2B] text-white text-lg sm:text-xl md:text-2xl font-light py-4 md:py-6 flex items-center justify-center group-hover:bg-[#A0A09F] transition duration-300">
              EVENTS
            </p>
          </div>

          {/* Card 3 - Simply Savory */}
          <div className="text-center group cursor-pointer">
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={Square}
                alt="Simply Savory Products"
                fill
                className="object-cover group-hover:brightness-75 transition duration-300"
              />
            </div>
            <p className="bg-[#2B2B2B] text-white text-lg sm:text-xl md:text-2xl font-light py-4 md:py-6 flex items-center justify-center group-hover:bg-[#A0A09F] transition duration-300">
              SIMPLY ZENKO
            </p>
          </div>

          {/* Card 4 - Amenities */}
          <div className="text-center group cursor-pointer">
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={Square}
                alt="Office Amenities"
                fill
                className="object-cover group-hover:brightness-75 transition duration-300"
              />
            </div>
            <p className="bg-[#2B2B2B] text-white text-lg sm:text-xl md:text-2xl font-light py-4 md:py-6 flex items-center justify-center group-hover:bg-[#A0A09F] transition duration-300">
              AMENITIES
            </p>
          </div>
        </div>
      </div>

      {/* Additional Services Section */}
      <section className="py-16 px-6 bg-[#A0A09F] text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <Fade>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
              TAILORED TO YOUR NEEDS
            </h2>
            <p className="text-lg text-white font-light opacity-90 max-w-2xl mx-auto">
              Each service is crafted with attention to detail, ensuring your
              event or daily needs are met with excellence and professionalism.
            </p>
            <button className="px-8 py-3 bg-white text-[#2B2B2B] hover:bg-[#2B2B2B] hover:text-white transition duration-300 text-lg font-medium">
              Get Quote
            </button>
          </Fade>
        </div>
      </section>
    </>
  );
}
