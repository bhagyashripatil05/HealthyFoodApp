

import { FiShoppingBag } from "react-icons/fi";

function Items({ foodnames, handleBuyButtonClick }) {
  return (
    <>
      <li className="list-group-item ">
        {foodnames}
        <button className="btn btn-secondary" onClick={handleBuyButtonClick}>
         
         <FiShoppingBag />

        </button>
      </li>
    </>
  );
}
export default Items;