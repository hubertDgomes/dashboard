import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Dashboard</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Link</a>
            </li>
            <li>
              <details className="block md:hidden">
                <summary>Parent</summary>
                <ul className="bg-base-100 rounded-t-none p-2 flex flex-col">
                  <li>
                    <Link to={"/"}>
                      <button>Go to Submit</button>
                    </Link>
                  </li>
                  <li>
                    <Link to={"/show"}>
                      <button>Go to See</button>
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
