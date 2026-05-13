import "@/components/PriceSeccion.css"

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

const PriceSeccion = ({producto}:{producto:productoProps}) => {
  return (
    <div className="PriceSeccion">
        <span className="precio">{producto.new_price}</span>
        <span className="descuento">{producto.old_price}</span>
    </div>
  )
}

export default PriceSeccion