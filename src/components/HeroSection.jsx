import Sidebar from "../partials/Sidebar";
import Hero from "../partials/Hero";

const HeroSection = () => {
  return (
    <div className="h-[100vh] w-[100vw] overflow-auto flex">
      <div className="h-full w-[18%] ">
        <Sidebar />
      </div>
      <div className="h-full w-[90%] ">
        <Hero />
      </div>
    </div>
  );
};

export default HeroSection;
