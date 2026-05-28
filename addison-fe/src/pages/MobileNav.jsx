import { useState } from "react"
import { NAVBARCONSTANT } from "../constants/NavbarConstant"
import { Link } from "react-router-dom"

const MobileNav = () => {
  const [navId, setNavId] = useState(0)
  return (
    <>
      <div>
        <div className="w-full">
          <span
            className="flex-1 border-gray-200 my-4 px-4"
            onClick={() => {
              setNavId(0)
            }}
          >
            <p className="py-2 px-6">Main Menu</p>
          </span>
          <span className="flex-1"></span>
        </div>
        <div className={navId !== 0 && "flex"}>
          <ul>
            {NAVBARCONSTANT.navlinks.parent.map((main) => (
              <li
                onClick={() => {
                  setNavId(main.id)
                }}
              >
                <Link
                  className="block px-6 py-4 bg-gray-200 border-b-2 border-gray-100 cursor-pointer hover:bg-gray-300"
                  to={main.link}
                >
                  {main.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {navId !== 0 &&
              NAVBARCONSTANT.navlinks.child
                .filter((item) => item.parentId == navId)
                .map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.link}
                      className="block px-6 py-4 bg-gray-200 border-b-2 border-gray-100 cursor-pointer hover:bg-gray-300"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default MobileNav
