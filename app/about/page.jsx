import Image from "next/image";
import Fade from "@/components/Fade";
import Cupcake from "@/public/assets/cupcake.jpg";

export const metadata = {
  title: "About Us | Zenko Catering",
  description:
    "Learn about our passion for quality ingredients and genuine hospitality in Manhattan",
};

export default function About() {
  return (
    <>
      <div className="relative min-h-[70vh] flex items-center justify-center px-6 mb-10">
        <Image
          src={Cupcake}
          alt="About Zenko"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="text-center text-white z-10">
          <h1 className="text-7xl font-medium tracking-widest m-5">ABOUT US</h1>
        </div>
      </div>

      <div className="flex text-center mx-auto content-center justify-center flex-col w-[80vw] md:w-[50vw] gap-4">
        <Fade>
          <h1 className="text-3xl font-medium leading-loose">WHO WE ARE</h1>
          <p className="font-light leading-loose">
            Zenko is a boutique firm located in the heart of midtown, 2 blocks
            south of Bryant Park. At Zenko, we have a common thread that
            resonates through everything we do: PASSION!
          </p>
        </Fade>

        <p className="font-light leading-loose ">
          Our stable of culinarians residing at our 39th street commissary
          represents a melting pot of talent from all over the world; 6
          continents and 18 countries. All of our menus are crafted with
          quality, locally sourced produce, sustainable practices, and inclusive
          standards. We are known for our love of food, commitment to our
          clients, and our “can-do” attitude.{" "}
        </p>
        <h1 className="text-3xl  font-medium  ">OUR SERVICES</h1>
        <p className="font-light leading-loose">
          A comprehensive catering program requires a specialized hospitality
          and operations solution. Our multifaceted culinary team builds
          thoughtfully selected menus for all four pillars of our services:
          Catering, Events, Simply Zenko, and Amenity Services. Click one of the
          buttons below to learn more.
        </p>
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
          {["CATERING", "EVENTS", "SIMPLY ZENKO", "AMENITIES"].map((item) => (
            <div
              key={item}
              className="flex-1 bg-gray-400 p-4 text-center hover:bg-gray-200 transition duration-300 "
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
