import Items from "./Items";

function FoodItems({ items }) {
  return (
    <>
      <ul className="list-group">
        {items.map((data, index) => (
          <Items
            key={index}
            foodnames={data}
            handleBuyButtonClick={() => console.log(data + " are baught")}
          />
        ))}
      </ul>
    </>
  );
}
export default FoodItems;