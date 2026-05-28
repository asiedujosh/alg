import { useContext } from "react";
import Logo from "../assets/image/algLogo.png";
import { NAVBARCONSTANT } from "../constants/NavbarConstant";
import { Link } from "react-router-dom";
import { GlobalApiData } from "../contextApi/global/globalContextApi";
import { AuthApiData } from "../contextApi/auth/authContextApi";

const Navbar = () => {
  const { userProfile, processLogout } = useContext(AuthApiData);
  const { mobileBar, setMobileBar } = useContext(GlobalApiData);

  return (
    <nav className="bg-black flex h-20 items-center justify-between top-0 absolute w-full z-50 shadow-lg">
      <div className="flex">
        {userProfile && userProfile.username ? (
          <Link to="/" className="flex items-center outline-none">
            <img src={Logo} className="w-32 px-4" alt="Logo" />
            <span className="text-white text-xl mx-4 hidden lg:inline">
              Welcome {userProfile.username}
            </span>
          </Link>
        ) : (
          <Link to="/" className="outline-none">
            <img src={Logo} className="w-32 px-4 py-4 bg-white" alt="Logo" />
          </Link>
        )}
      </div>

      <div className="flex items-center">
        <ul className="hidden md:flex h-20">
          {NAVBARCONSTANT.navlinks.parent.map((main) => (
            <li
              key={main.id}
              className={`dropdown px-8 flex items-center h-full transition-colors duration-200 outline-none select-none ${
                main.title === "MAKE A BOOKING"
                  ? "bg-yellow-500 hover:bg-yellow-400"
                  : "hover:bg-gray-800"
              } cursor-pointer`}
            >
              {userProfile &&
              userProfile.username &&
              main.title === "SIGN IN" ? (
                <span
                  className="text-white font-medium"
                  onClick={() => processLogout()}
                >
                  LOGOUT
                </span>
              ) : (
                <Link
                  className={`text-white font-medium outline-none ${
                    main.title === "MAKE A BOOKING"
                      ? "text-black"
                      : "hover:text-gray-300"
                  }`}
                  to={main.link}
                >
                  {main.title}
                </Link>
              )}

              {/* Dropdown Content */}
              <div className="dropdown-content hidden absolute top-20 left-0 w-full bg-black z-40 shadow-xl">
                <div className="flex flex-col">
                  {NAVBARCONSTANT.navlinks.child
                    .filter((item) => item.parentId === main.id)
                    .map((item) => (
                      <div key={item.id} className="relative group/item">
                        <Link
                          to={item.link}
                          className={`block px-6 py-4 border-b border-gray-800 text-white outline-none ${
                            item.link === "#"
                              ? "opacity-50 cursor-default"
                              : "hover:bg-gray-700"
                          }`}
                        >
                          {item.title}
                        </Link>

                        {/* Grandchild items could go here if needed */}
                      </div>
                    ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <div className="md:hidden px-4">
          <button
            className="text-white focus:outline-none p-2"
            onClick={() => setMobileBar((prev) => !prev)}
          >
            {mobileBar ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
