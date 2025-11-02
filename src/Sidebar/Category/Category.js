import "./Category.css";
import Input from "../../Components/input";

function Category({ handleChange }) {
  return (
    <div>
      <h2 className="sidebar-title">Category</h2>

      <div>
        <label className="sidebar-label-container">
          <input onChange={handleChange} type="radio" value="" name="test" />
          <span className="checkmark"></span>All
        </label>
        <Input
          handleChange={handleChange}
          value="Turkomaz"
          title="Turkomaz"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Baord"
          title="Board"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="phones"
          title="phones"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Food"
          title="Food"
          name="test"
        />
      </div>
    </div>
  );
}

export default Category;