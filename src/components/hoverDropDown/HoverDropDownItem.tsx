import "./HoverDropDownItem.css";

const HoverDropDownItem = (props: any) => {
  return (
    <li>
      <a {...props}>
        <span>{props.icon}</span>
        {props.children}
      </a>
    </li>
  );
};

export default HoverDropDownItem;
