import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./component/Header";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CiLocationOn, CiUser } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { FaHandHoldingDollar } from "react-icons/fa6";

function App() {
  const data = [
    { logo: <CiLocationOn />, title: "50+ Destinations" },
    { logo: <FaHandHoldingDollar />, title: "Best Price Guarantee" },
    { logo: <CiUser />, title: "ECO FRIENDLY TOURISM" },
    { logo: <SlCalender />, title: "Super Fast Booking" },
  ];

  return (
    <>
      <div
        className="text-white min-h-[100vh] lg:min-h-[82vh] flex flex-col"
        style={{
          backgroundImage: `url("https://pakistantravelplaces.com/wp-content/uploads/2025/12/new-banner.jpg")`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Header />

        {/* Hero Content */}
        <div className="flex-1 flex items-center">
          <div className="px-6 sm:px-10 md:px-12 w-full">
            <div className="flex flex-col gap-3 max-w-3xl">
              <h3 className="text-lg sm:text-xl md:text-2xl uppercase">
                open your eyes to
              </h3>

              <h1 className="text-4xl sm:text-5xl md:text-6xl uppercase font-semibold">
                Shangri La
              </h1>

              <h2 className="text-5xl sm:text-4xl md:text-5xl font-bold">
                The hidden World
              </h2>
            </div>

            {/* Buttons */}
            <div className="mt-12 md:mt-6 flex flex-row justify-center md:justify-start md:ml-6 gap-3 sm:gap-4">
              <button className="flex items-center justify-center bg-[#81d742] text-sm sm:text-[15px] font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full gap-2">
                <FaPhoneAlt /> Call Now
              </button>

              <button className="flex items-center justify-center bg-[#dd9934] text-sm sm:text-[15px] font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full gap-2">
                <FaWhatsapp /> Whatsapp
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="bg-[#477de7] text-white px-4 sm:px-6 md:px-12 py-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-4 justify-start">
              <span className="text-2xl sm:text-3xl">{item.logo}</span>
              <span className="text-sm sm:text-[16px] font-semibold">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
