import { BiBell, BiHome, BiUser } from "react-icons/bi";
import { CiSearch, CiSettings } from "react-icons/ci";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-transparent px-4 md:px-6 py-3 md:py-4">
      {/* Left Side - Breadcrumb */}
      <div className="flex items-center gap-2 text-gray-500">
        <BiHome className="text-gray-500 text-lg md:text-xl" />
        <h2 className="text-base md:text-lg font-semibold text-gray-800">
          Dashboard
        </h2>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Search Box (hidden on mobile) */}
        <div className="relative hidden md:block">
          <CiSearch className="absolute left-3 top-2.5 text-gray-400" />
          <input
            type="search"
            className="pl-10 pr-4 py-2 border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 shadow-sm w-40 lg:w-60"
            placeholder="Type here..."
          />
        </div>

        {/* Search Icon (visible only on mobile) */}
        <div className="md:hidden cursor-pointer">
          <CiSearch size={20} className="text-gray-600 hover:text-gray-900" />
        </div>

        {/* Sign In */}
        <div className="hidden sm:flex items-center gap-1 cursor-pointer text-gray-600 hover:text-gray-900">
          <BiUser size={18} />
          <span className="text-sm font-medium">Sign in</span>
        </div>

        {/* Settings */}
        <CiSettings
          size={20}
          className="cursor-pointer text-gray-600 hover:text-gray-900"
        />

        {/* Notifications */}
        <BiBell
          size={20}
          className="cursor-pointer text-gray-600 hover:text-gray-900"
        />
      </div>
    </nav>
  );
};

export default Navbar;
