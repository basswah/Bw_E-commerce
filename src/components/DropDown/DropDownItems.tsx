import "./DropDownItems.css"
const DropDownItems = (props: any) => {
  return (
    <div className="options" {...props}>
      {props.children}
    </div>
  );
};

export default DropDownItems;
