import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { manageQuantity, removeItem } from "./Redux/slice";

const SelectedItems = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  console.log(cartItems);
  return (
    <div className=" shadow p-10 my-10 shadow-black w-[900px] m-auto ">
      {cartItems?.items.map((item) => (
        <div className=" border-b-2 border-gray-400 flex justify-between items-center">
          <div className="flex justify-center items-center">
            <img className="w-20 h-20 rounded-sm" src={item.thumbnail} />
            <div>
              <p>{item.title}</p>
              <p>{item.brand}</p>
            </div>
          </div>
          <div className="text-right flex gap-3 items-center">
            <input
              onChange={(e) =>
                dispatch(
                  manageQuantity({ id: item.id, quantity: e.target.value })
                )
              }
              className="border h-7 border-black rounded-sm p-1"
              type="number"
              value={item.quantity ? item.quantity : 1}
              placeholder="Quantity"
            />
            <div>
              <p>{item.quantity ? item.price * item.quantity : item.price}</p>
              <button
                onClick={() => dispatch(removeItem(item))}
                className="bg-blue-500 cursor-pointer py-3 px-5 rounded-sm text-white font-bold"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
      <div className="text-right font-bold text-green-500">
        <p>
          TOTAL :{" "}
          {cartItems.items.reduce(
            (sum, item) =>
              sum + (item.quantity ? item.price * item.quantity : item.price),
            0
          )}
        </p>
      </div>
    </div>
  );
};

export default SelectedItems;
