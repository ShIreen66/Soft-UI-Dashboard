import Navbar from "./Navbar";
import {
  BsCurrencyDollar,
  BsPeople,
  BsPersonPlus,
  BsCart,
} from "react-icons/bs";

import rocket from "../assets/rocket.webp"; 
import image from "../assets/image.avif"; 
import chart from "../assets/chart.png"; 
import charts from "../assets/charts.png"; 

const stats = [
  {
    title: "Today's Money",
    value: "$53,000",
    change: "+55%",
    icon: <BsCurrencyDollar />,
  },
  { title: "Today's Users", value: "2,300", change: "+3%", icon: <BsPeople /> },
  {
    title: "New Clients",
    value: "+3,462",
    change: "-2%",
    icon: <BsPersonPlus />,
  },
  { title: "Sales", value: "$103,430", change: "+5%", icon: <BsCart /> },
];

const Hero = () => {
  return (
    <>
      <Navbar />
      <div className="flex-1 p-6 bg-gray-50 min-h-screen">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              {/* Left Side */}
              <div>
                <p className="text-gray-500 text-sm font-semibold">
                  {stat.title}
                </p>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h2>
                  <span
                    className={`text-sm font-medium ${
                      stat.change.includes("-")
                        ? "text-red-500"
                        : "text-green-500"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>

              {/* Right Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-400 to-blue-600 text-white text-xl shadow-md">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Left Card */}
          <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between">
            <div className="max-w-xs">
              <h3 className="text-sm mb-1 text-gray-600 font-semibold">
                Build by developers
              </h3>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Soft UI Dashboard
              </h3>
              <p className="text-gray-500 mb-4 text-sm">
                From colors, cards, typography to complex elements, you will
                find the full <br /> documentation.
              </p>
              <button className="text-gray-600 text-sm font-semibold flex items-center gap-1">
                Read More →
              </button>
            </div>

            <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-6 rounded-2xl flex items-center justify-center">
              <img
                src={rocket}
                alt="Rocket"
                className="h-28 w-28 object-contain"
              />
            </div>
          </div>

          {/* Right Card with Background */}
          <div
            className="relative bg-cover bg-center rounded-2xl shadow p-6 flex items-end h-64"
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/70 rounded-2xl"></div>

            <div className="relative text-white max-w-md">
              <h3 className="text-lg font-bold mb-2">Work with the rockets</h3>
              <p className="text-sm mb-4">
                Wealth creation is an evolutionarily recent positive-sum game.
                It is all about who take the opportunity first.
              </p>
              <button className="text-sm font-semibold flex items-center gap-1">
                Read More →
              </button>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <img src={chart} alt="Chart" className="w-full h-full object-cover" />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <img src={charts} alt="Charts" className="w-full h-full " />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
