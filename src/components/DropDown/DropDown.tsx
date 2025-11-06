import { TbMathGreater } from "react-icons/tb";
import "./DropDown.css";
const DropDown = (props: any) => {
  return (
    <div {...props} className="box">
      <input
        type="text"
        className="text-box"
        readOnly
        placeholder={props.placeholder}
      />

      <TbMathGreater className="drop-down-icon" />

      <div className="options">{props.children}</div>
    </div>
  );
};

export default DropDown;
