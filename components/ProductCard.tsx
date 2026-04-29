import "@/components/ProductCard.css"
import ProductDetails from "@/components/ProductDetails"
import Image from "next/image"

const imagenProducto = "/image-product-mobile.jpg";
const imagenProductoDesk = "/image-product-desktop.jpg";

const ProductCard = () => {
  return (
    <div className="contenedor">
        {/* <Image  src={imagenProducto} alt="Imagen del producto" className="imagen" width={350} height={350}/> */}
        <picture>
            <source media="(min-width: 755px)" srcSet={imagenProductoDesk} />
            <Image src={imagenProducto} alt="Imagen del producto" className="imagen" width={350} height={350}/>
        </picture>
        <ProductDetails/>
    </div>
  )
}

export default ProductCard