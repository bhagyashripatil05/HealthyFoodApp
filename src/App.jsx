import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Message from "./Message";
import FoodItems from "./FoodItems";
import Container from "./Container";
import Header from "./Header";
import FoodInput from "./FoodInput";
import { useState } from "react";
function App(){
  let [foodData, setfoodData] = useState(["Fruits", "Green Vegetables"]);

  const handleOnKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFood = event.target.value; // milk

      let foodnames = [...foodData, newFood]; // Fruits, Green Vegetables, Milk
      setfoodData(foodnames);
      //console.log("Enter key is pressed");
    }
  };

  return (
    <Container>
      <Header />
      <FoodInput onKeyDownEvent={handleOnKeyDown} />
      <FoodItems items={foodData} />
    </Container>
  );
}
export default App;