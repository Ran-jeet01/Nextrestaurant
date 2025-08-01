// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Fade from "@/components/Fade";
// import Juice from "@/public/assets/food1.avif";
// import Square from "@/public/assets/square.jpg";
// import bgImage from "@/public/assets/food1.avif";

// export default function Menus() {
//   const [selectedMenu, setSelectedMenu] = useState(null);

//   const menuData = {
//     dropoff: {
//       title: "DROP-OFF CATERING",
//       subtitle: "Perfect for meetings, conferences, and corporate events",
//       sections: [
//         {
//           name: "BREAKFAST OPTIONS",
//           items: [
//             {
//               name: "Continental Breakfast",
//               description:
//                 "Fresh pastries, seasonal fruit, premium coffee service with artisan bagels and cream cheese",
//               price: "Starting at $12 per person",
//             },
//             {
//               name: "Executive Breakfast Boxes",
//               description:
//                 "Individual gourmet boxes featuring bagel, cream cheese, fresh fruit, Greek yogurt, and granola",
//               price: "Starting at $15 per person",
//             },
//             {
//               name: "Hot Breakfast Buffet",
//               description:
//                 "Fluffy scrambled eggs, crispy bacon, breakfast sausage, roasted breakfast potatoes, fresh fruit",
//               price: "Starting at $18 per person",
//             },
//           ],
//         },
//         {
//           name: "LUNCH SELECTIONS",
//           items: [
//             {
//               name: "Artisan Sandwich Platter",
//               description:
//                 "Chef-crafted sandwiches on fresh-baked breads with premium meats, cheeses, and seasonal vegetables",
//               price: "Starting at $16 per person",
//             },
//             {
//               name: "Mediterranean Power Bowls",
//               description:
//                 "Quinoa, grilled vegetables, chickpeas, feta cheese, hummus, and house-made tzatziki",
//               price: "Starting at $14 per person",
//             },
//             {
//               name: "Build-Your-Own Deli Station",
//               description:
//                 "Premium sliced meats, artisan cheeses, fresh breads, condiments, and seasonal salads",
//               price: "Starting at $18 per person",
//             },
//           ],
//         },
//       ],
//     },
//     fullservice: {
//       title: "FULL SERVICE CATERING",
//       subtitle: "Complete event experience with professional service staff",
//       sections: [
//         {
//           name: "HORS D'OEUVRES",
//           items: [
//             {
//               name: "Artisan Cheese & Charcuterie Display",
//               description:
//                 "Curated selection of local cheeses, cured meats, fresh fruits, nuts, and artisan crackers",
//               price: "Starting at $8 per person",
//             },
//             {
//               name: "Seasonal Vegetable Crudité",
//               description:
//                 "Fresh seasonal vegetables with house-made herb ranch and roasted red pepper hummus",
//               price: "Starting at $6 per person",
//             },
//             {
//               name: "Smoked Salmon Canapés",
//               description:
//                 "House-smoked Atlantic salmon on toasted brioche points with capers and dill cream",
//               price: "Starting at $12 per person",
//             },
//           ],
//         },
//         {
//           name: "MAIN COURSES",
//           items: [
//             {
//               name: "Pan-Seared Atlantic Salmon",
//               description:
//                 "Herb-crusted salmon with lemon butter sauce, roasted seasonal vegetables, and wild rice pilaf",
//               price: "Starting at $28 per person",
//             },
//             {
//               name: "Braised Beef Short Rib",
//               description:
//                 "Red wine braised short rib with roasted root vegetables and creamy horseradish mashed potatoes",
//               price: "Starting at $32 per person",
//             },
//             {
//               name: "Wild Mushroom Risotto",
//               description:
//                 "Creamy Arborio rice with seasonal wild mushrooms, truffle oil, and aged Parmesan",
//               price: "Starting at $24 per person",
//             },
//           ],
//         },
//         {
//           name: "DESSERT SELECTIONS",
//           items: [
//             {
//               name: "Seasonal Fruit Tarts",
//               description:
//                 "House-made pastry cream tarts topped with fresh seasonal fruits and mint",
//               price: "Starting at $8 per person",
//             },
//             {
//               name: "Chocolate Decadence",
//               description:
//                 "Rich dark chocolate mousse with fresh berry compote and whipped cream",
//               price: "Starting at $10 per person",
//             },
//             {
//               name: "Artisan Dessert Platter",
//               description:
//                 "Selection of house-made cookies, petit fours, and seasonal confections",
//               price: "Starting at $6 per person",
//             },
//           ],
//         },
//       ],
//     },
//   };

//   return (
//     <>
//       {/* Hero Section */}
//       <div className="relative min-h-[50vh] md:min-h-[70vh] flex items-center justify-center px-4 mb-8 md:mb-10">
//         <Image
//           src={Juice}
//           alt="Zenko menus"
//           fill
//           className="object-cover"
//           priority
//         />
//         <div className="absolute inset-0 bg-black opacity-50"></div>
//         <div className="text-center text-white z-10 px-4">
//           <Fade>
//             <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-widest mb-3 md:mb-5">
//               MENUS
//             </h1>
//             <p className="text-base md:text-lg lg:text-xl">
//               Explore Our Menu Options
//             </p>
//           </Fade>
//         </div>
//       </div>

// {!selectedMenu && (
//         <div className="flex justify-center mb-10 md:mb-20 px-4">
//           <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
//             {/* Drop-off Menu */}
//             <div
//               className="group text-center overflow-hidden rounded-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
//               onClick={() => setSelectedMenu("dropoff")}
//             >
//               <div className="w-full h-64 md:h-80 overflow-hidden">
//                 <img
//                   src={Square}
//                   alt="Drop-off menu"
//                   className="w-full h-full object-cover transition duration-300 group-hover:brightness-75 group-hover:scale-105"
//                 />
//               </div>
//               <p className="bg-black text-white text-lg md:text-xl font-light py-4 md:py-6">
//                 DROP-OFF
//               </p>
//             </div>

//             {/* Full Service Menu */}
//             <div
//               className="group text-center overflow-hidden rounded-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
//               onClick={() => setSelectedMenu("fullservice")}
//             >
//               <div className="w-full h-64 md:h-80 overflow-hidden">
//                 <img
//                   src={bgImage}
//                   alt="Full service menu"
//                   className="w-full h-full object-cover transition duration-300 group-hover:brightness-75 group-hover:scale-105"
//                 />
//               </div>
//               <p className="bg-black text-white text-lg md:text-xl font-light py-4 md:py-6">
//                 FULL SERVICE
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Detailed Menu Display */}
//       {selectedMenu && (
//         <>
//           {/* Menu Header */}
//           <section className="py-20 px-6 bg-white text-center">
//             <div className="max-w-4xl mx-auto space-y-6">
//               <Fade>
//                 <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide">
//                   {menuData[selectedMenu].title}
//                 </h2>
//                 <p className="text-base sm:text-lg text-gray-700 font-light">
//                   {menuData[selectedMenu].subtitle}
//                 </p>
//               </Fade>
//               <button
//                 onClick={() => setSelectedMenu(null)}
//                 className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition text-lg"
//               >
//                 ← Back to Menu Selection
//               </button>
//             </div>
//           </section>

//           {/* Menu Sections */}
//           {menuData[selectedMenu].sections.map((section, sectionIndex) => (
//             <section
//               key={sectionIndex}
//               className="flex flex-col md:flex-row min-h-[70vh] w-full"
//             >
//               {/* Text Section */}
//               <div
//                 className={`w-full md:w-1/2 flex items-center justify-center bg-[#2B2B2B] text-white p-10 min-h-[50vh] md:min-h-0 ${
//                   sectionIndex % 2 === 1 ? "order-1 md:order-2" : ""
//                 }`}
//               >
//                 <div className="text-center space-y-6 max-w-lg">
//                   <Fade>
//                     <h2 className="text-2xl sm:text-3xl font-light mb-8">
//                       {section.name}
//                     </h2>
//                     <div className="space-y-6 text-left">
//                       {section.items.map((item, itemIndex) => (
//                         <div
//                           key={itemIndex}
//                           className="border-l-2 border-[#A0A09F] pl-4"
//                         >
//                           <h3 className="text-lg font-medium mb-2">
//                             {item.name}
//                           </h3>
//                           <p className="text-base text-gray-200 font-light mb-2 leading-relaxed">
//                             {item.description}
//                           </p>
//                           <p className="text-[#A0A09F] font-light text-sm">
//                             {item.price}
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                     <button className="px-6 py-3 mt-6 bg-white text-[#2B2B2B] hover:bg-[#5b5959] hover:text-white transition">
//                       Request Quote
//                     </button>
//                   </Fade>
//                 </div>
//               </div>

//               {/* Image Section */}
//               <div
//                 className={`w-full md:w-1/2 min-h-[50vh] md:min-h-0 bg-cover bg-center ${
//                   sectionIndex % 2 === 1 ? "order-2 md:order-1" : ""
//                 }`}
//                 style={{
//                   backgroundImage: `url(${
//                     sectionIndex % 2 === 0 ? Square : bgImage
//                   })`,
//                 }}
//               ></div>
//             </section>
//           ))}

//           {/* Contact Section */}
//           <section className="py-20 px-6 bg-white text-center">
//             <div className="max-w-4xl mx-auto space-y-6">
//               <Fade>
//                 <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide">
//                   READY TO ORDER?
//                 </h2>
//                 <p className="text-base sm:text-lg text-gray-700 font-light">
//                   Our team is ready to help you create the perfect menu for your
//                   event. Contact us today to discuss your catering needs and get
//                   a custom quote.
//                 </p>
//               </Fade>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <button className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition text-lg">
//                   Contact Us
//                 </button>
//                 <button className="px-6 py-3 bg-[#A0A09F] border border-[#A0A09F] text-white hover:bg-black hover:border-black transition text-lg">
//                   Get Custom Quote
//                 </button>
//               </div>
//             </div>
//           </section>    </>
//   );
// }
"use client";

import { useState } from "react";
import Image from "next/image";
import Fade from "@/components/Fade";
import Juice from "@/public/assets/food1.avif";
import Square from "@/public/assets/square.jpg";
import bgImage from "@/public/assets/food1.avif";

export default function Menus() {
  const [selectedMenu, setSelectedMenu] = useState(null);

  const menuData = {
    dropoff: {
      title: "DROP-OFF CATERING",
      subtitle: "Perfect for meetings, conferences, and corporate events",
      sections: [
        {
          name: "BREAKFAST OPTIONS",
          items: [
            {
              name: "Continental Breakfast",
              description:
                "Fresh pastries, seasonal fruit, premium coffee service with artisan bagels and cream cheese",
              price: "Starting at $12 per person",
            },
            {
              name: "Executive Breakfast Boxes",
              description:
                "Individual gourmet boxes featuring bagel, cream cheese, fresh fruit, Greek yogurt, and granola",
              price: "Starting at $15 per person",
            },
            {
              name: "Hot Breakfast Buffet",
              description:
                "Fluffy scrambled eggs, crispy bacon, breakfast sausage, roasted breakfast potatoes, fresh fruit",
              price: "Starting at $18 per person",
            },
          ],
        },
        {
          name: "LUNCH SELECTIONS",
          items: [
            {
              name: "Artisan Sandwich Platter",
              description:
                "Chef-crafted sandwiches on fresh-baked breads with premium meats, cheeses, and seasonal vegetables",
              price: "Starting at $16 per person",
            },
            {
              name: "Mediterranean Power Bowls",
              description:
                "Quinoa, grilled vegetables, chickpeas, feta cheese, hummus, and house-made tzatziki",
              price: "Starting at $14 per person",
            },
            {
              name: "Build-Your-Own Deli Station",
              description:
                "Premium sliced meats, artisan cheeses, fresh breads, condiments, and seasonal salads",
              price: "Starting at $18 per person",
            },
          ],
        },
      ],
    },
    fullservice: {
      title: "FULL SERVICE CATERING",
      subtitle: "Complete event experience with professional service staff",
      sections: [
        {
          name: "HORS D'OEUVRES",
          items: [
            {
              name: "Artisan Cheese & Charcuterie Display",
              description:
                "Curated selection of local cheeses, cured meats, fresh fruits, nuts, and artisan crackers",
              price: "Starting at $8 per person",
            },
            {
              name: "Seasonal Vegetable Crudité",
              description:
                "Fresh seasonal vegetables with house-made herb ranch and roasted red pepper hummus",
              price: "Starting at $6 per person",
            },
            {
              name: "Smoked Salmon Canapés",
              description:
                "House-smoked Atlantic salmon on toasted brioche points with capers and dill cream",
              price: "Starting at $12 per person",
            },
          ],
        },
        {
          name: "MAIN COURSES",
          items: [
            {
              name: "Pan-Seared Atlantic Salmon",
              description:
                "Herb-crusted salmon with lemon butter sauce, roasted seasonal vegetables, and wild rice pilaf",
              price: "Starting at $28 per person",
            },
            {
              name: "Braised Beef Short Rib",
              description:
                "Red wine braised short rib with roasted root vegetables and creamy horseradish mashed potatoes",
              price: "Starting at $32 per person",
            },
            {
              name: "Wild Mushroom Risotto",
              description:
                "Creamy Arborio rice with seasonal wild mushrooms, truffle oil, and aged Parmesan",
              price: "Starting at $24 per person",
            },
          ],
        },
        {
          name: "DESSERT SELECTIONS",
          items: [
            {
              name: "Seasonal Fruit Tarts",
              description:
                "House-made pastry cream tarts topped with fresh seasonal fruits and mint",
              price: "Starting at $8 per person",
            },
            {
              name: "Chocolate Decadence",
              description:
                "Rich dark chocolate mousse with fresh berry compote and whipped cream",
              price: "Starting at $10 per person",
            },
            {
              name: "Artisan Dessert Platter",
              description:
                "Selection of house-made cookies, petit fours, and seasonal confections",
              price: "Starting at $6 per person",
            },
          ],
        },
      ],
    },
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-[50vh] md:min-h-[70vh] flex items-center justify-center px-4 mb-8 md:mb-10">
        <Image
          src={Juice}
          alt="Zenko menus"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="text-center text-white z-10 px-4">
          <Fade>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-widest mb-3 md:mb-5">
              MENUS
            </h1>
            <p className="text-base md:text-lg lg:text-xl">
              Explore Our Menu Options
            </p>
          </Fade>
        </div>
      </div>

      {/* Menu Selection */}
      {!selectedMenu && (
        <div className="flex justify-center mb-10 md:mb-20 px-4">
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Drop-off Menu */}
            <div
              className="group text-center overflow-hidden rounded-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedMenu("dropoff")}
            >
              <div className="relative w-full h-64 md:h-80">
                <Image
                  src={Square}
                  alt="Drop-off menu"
                  fill
                  className="object-cover transition duration-300 group-hover:brightness-75 group-hover:scale-105"
                />
              </div>
              <p className="bg-black text-white text-lg md:text-xl font-light py-4 md:py-6">
                DROP-OFF
              </p>
            </div>

            {/* Full Service Menu */}
            <div
              className="group text-center overflow-hidden rounded-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedMenu("fullservice")}
            >
              <div className="relative w-full h-64 md:h-80">
                <Image
                  src={bgImage}
                  alt="Full service menu"
                  fill
                  className="object-cover transition duration-300 group-hover:brightness-75 group-hover:scale-105"
                />
              </div>
              <p className="bg-black text-white text-lg md:text-xl font-light py-4 md:py-6">
                FULL SERVICE
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Menu Display */}
      {selectedMenu && (
        <>
          <section className="py-20 px-6 bg-white text-center">
            <div className="max-w-4xl mx-auto space-y-6">
              <Fade>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide">
                  {menuData[selectedMenu].title}
                </h2>
                <p className="text-base sm:text-lg text-gray-700 font-light">
                  {menuData[selectedMenu].subtitle}
                </p>
              </Fade>
              <button
                onClick={() => setSelectedMenu(null)}
                className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition text-lg"
              >
                ← Back to Menu Selection
              </button>
            </div>
          </section>

          {/* Menu Sections */}
          {menuData[selectedMenu].sections.map((section, sectionIndex) => (
            <section
              key={sectionIndex}
              className="flex flex-col md:flex-row min-h-[70vh] w-full"
            >
              {/* Text Section */}
              <div
                className={`w-full md:w-1/2 flex items-center justify-center bg-[#2B2B2B] text-white p-10 min-h-[50vh] md:min-h-0 ${
                  sectionIndex % 2 === 1 ? "order-1 md:order-2" : ""
                }`}
              >
                <div className="text-center space-y-6 max-w-lg">
                  <Fade>
                    <h2 className="text-2xl sm:text-3xl font-light mb-8">
                      {section.name}
                    </h2>
                    <div className="space-y-6 text-left">
                      {section.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="border-l-2 border-[#A0A09F] pl-4"
                        >
                          <h3 className="text-lg font-medium mb-2">
                            {item.name}
                          </h3>
                          <p className="text-base text-gray-200 font-light mb-2 leading-relaxed">
                            {item.description}
                          </p>
                          <p className="text-[#A0A09F] font-light text-sm">
                            {item.price}
                          </p>
                        </div>
                      ))}
                    </div>
                    <button className="px-6 py-3 mt-6 bg-white text-[#2B2B2B] hover:bg-[#5b5959] hover:text-white transition">
                      Request Quote
                    </button>
                  </Fade>
                </div>
              </div>

              {/* Image Section */}
              <div
                className={`w-full md:w-1/2 min-h-[50vh] md:min-h-0 bg-cover bg-center ${
                  sectionIndex % 2 === 1 ? "order-2 md:order-1" : ""
                }`}
                style={{
                  backgroundImage: `url('${
                    sectionIndex % 2 === 0 ? Square.src : bgImage.src
                  }')`,
                }}
              ></div>
            </section>
          ))}

          {/* Contact Section */}
          <section className="py-20 px-6 bg-white text-center">
            <div className="max-w-4xl mx-auto space-y-6">
              <Fade>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide">
                  READY TO ORDER?
                </h2>
                <p className="text-base sm:text-lg text-gray-700 font-light">
                  Our team is ready to help you create the perfect menu for your
                  event. Contact us today to discuss your catering needs and get
                  a custom quote.
                </p>
              </Fade>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition text-lg">
                  Contact Us
                </button>
                <button className="px-6 py-3 bg-[#A0A09F] border border-[#A0A09F] text-white hover:bg-black hover:border-black transition text-lg">
                  Get Custom Quote
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
