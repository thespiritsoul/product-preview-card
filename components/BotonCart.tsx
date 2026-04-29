import "@/components/BotonCart.css";
import Image from "next/image";

const ICON = "/icon-cart.svg"

const BotonCart = () => {
  return (
    <div className="boton">
        <Image src={ICON} alt="cart_icon" width={18} height={18}></Image>
        <p>Add to Cart</p>
    </div>
  )
}

export default BotonCart