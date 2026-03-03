import React from "react";
import { FaCartArrowDown } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector((state) => state.cart);

  return (
    <div className="p-12">
      <div className="bg-blue-500 p-10 flex justify-between items-center ">
        <div>
          <Link to="/">
            <ul className="flex items-center gap-5 cursor-pointer font-bold">
              <li className="text-2xl">NEX2</li>
              <li>HOME</li>
            </ul>
          </Link>
        </div>
        <Link to="/selected">
          <div className="cursor-pointer flex relative">
            <FaCartArrowDown />
            <span className="absolute -top-4 -right-1">
              {cartItems.items.length}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
