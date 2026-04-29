import "@/components/ProductDetails.css"
import PriceSeccion from "@/components/PriceSeccion"
import BotonCart from "@/components/BotonCart";
const ProductDetails = () => {
  return (
    <div className="contenido">
        <h3 className="categoria">Perfume</h3>
        <h2 className="titulo">Gabrielle Essence Eau De Parfum</h2>
        <p className="descripcion">
            A floral, solar and voluptuous
            interpretation composed by Olivier
            Polge, Perfumer-Creator for the House of CHANEL.
        </p>
        <PriceSeccion/>
        <BotonCart/>
    </div>
  )
}

export default ProductDetails