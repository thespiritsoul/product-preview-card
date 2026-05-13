import "@/components/ProductCard.css"
import ProductDetails from "@/components/ProductDetails"
import Image from "next/image"

const imagenProducto = "/image-product-mobile.jpg";
const imagenProductoDesk = "/image-product-desktop.jpg";

interface productoProps {
  createdAt:string,
  title:string,
  image:string,
  category:string,
  description:string,
  new_price:string,
  old_price:string,
  id:string
}

const ProductCard = ({producto}:{producto:productoProps}) => {
  return (
    <div className="contenedor">
      <img key={`${producto.id}`} src={`${producto.image}`} alt="Imagen del producto" className="imagen"/>
      <ProductDetails producto={producto}/>
    </div>
  )
}

export default ProductCard