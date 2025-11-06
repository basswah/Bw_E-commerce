import { Fragment } from "react";
import ReactDOM from "react-dom";
import "./Modal.css";
import { useShowCart } from "../../store/Store";

const Backdrop = () => {
  const { setShowCart } = useShowCart();
  return <div onClick={() => setShowCart(false)} className="backdrop" />;
};

const ModalOverlay = (props: any) => {
  return (
    <div className="modal">
      <div className="content">{props.children}</div>
    </div>
  );
};

const portalElement = document.getElementById("overlays");

const Modal = (props: any) => {
  if (!portalElement) {
    return null;
  }
  
  return (
    <Fragment>
      {ReactDOM.createPortal(<Backdrop />, portalElement)}
      {ReactDOM.createPortal(
        <ModalOverlay>{props.children}</ModalOverlay>,
        portalElement
      )}
    </Fragment>
  );
};

export default Modal;
