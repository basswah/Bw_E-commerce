import Filter from "./Filter/Filter";
import Productitems from "./Product-Items/Productitems";
import "./Body.css";

const Body = () => {
  return (
    <div className="body">
      <Filter />
      <Productitems />
    </div>
  );
};

export default Body;
