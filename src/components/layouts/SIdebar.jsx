import React from "react";
import { Link } from "react-router-dom";

const SIdebar = () => {
  return (
    <>
      <div className="hidden md:block h-100% w-80 bg-transparent shadow-2xl border border-black/10 p-5 rounded-[10px]">
        <div className="flex flex-col gap-y-9">
          <Link to={"/"}>
            <button className="btn btn-wide">Add Product</button>
          </Link>
          <Link to={"/show"}>
            <button className="btn btn-wide">See the products</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default SIdebar;
