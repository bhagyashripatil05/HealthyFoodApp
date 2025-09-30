function FoodInput({ onKeyDownEvent }) {
  return (
    <>
      <input
        type="text"
        className="form-control mb-1 p-2"
        placeholder="Enter your healthy food name"
        onKeyDown={onKeyDownEvent}
      />
    </>
  );
}
export default FoodInput;
