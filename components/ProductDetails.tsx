import "@/components/ProductDetails.css"
import PriceSeccion from "@/components/PriceSeccion"
import BotonCart from "@/components/BotonCart";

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

const ProductDetails = ({producto}:{producto:productoProps}) => {
  return (
    <div className="contenido">
        <h3 className="categoria">{producto.category}</h3>
        <h2 className="titulo">{producto.title}</h2>
        <p className="descripcion">{producto.description}</p>
        <PriceSeccion producto={producto}/>
        <BotonCart/>
    </div>
  )
}

export default ProductDetails