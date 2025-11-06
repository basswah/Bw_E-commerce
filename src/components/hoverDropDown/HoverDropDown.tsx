import "./HoverDropDown.css";

const HoverDropDown = (props: any) => {
  return (
    <div className="drop-down">
        <p>{props.title}</p>
      <ul>
        {props.children}
      </ul>
    </div>
  );
};

export default HoverDropDown;
