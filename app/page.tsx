import ProductCard from "@/components/ProductCard";

const product = [
    {
        createdAt: "2026-04-16T23:33:25.464Z",
        title: "Bleu Channel",
        image: "https://i.postimg.cc/htmLWxXN/imagen01.jpg",
        category: "Perfume",
        description: "El mercado de perfumes masculinos ofrece una variedad de opciones en el color azul.",
        new_price: "150.00",
        old_price: "220.50",
        id: "1"
    },
    {
        createdAt: "2026-04-17T10:05:10.121Z",
        title: "Eros Versace",
        image: "https://i.postimg.cc/sgWYdSBv/imagen02.jpg",
        category: "Perfume",
        description: "Si buscas una fragancia llamativa y atractiva, el perfume Eros Versace es la opción perfecta. Con notas de menta, manzana verde y limón.",
        new_price: "100.00",
        old_price: "175.00",
        id: "2"
    },{
        createdAt: "2026-04-17T00:28:00.232Z",
        title: "Bleu de chanel L'EXCLUSIF",
        image: "https://i.postimg.cc/0Nqp8Qmj/imagen03.jpg",
        category: "Perfume",
        description: "Diseñado como un Extrait de Parfum, BLEU DE CHANEL L'EXCLUSIF es una fragancia compleja con un rastro hipnótico.",
        new_price: "130.50",
        old_price: "170.00",
        id: "3"
    },
    {
        createdAt: "2026-04-17T09:30:14.853Z",
        title: "Versace",
        image: "https://i.postimg.cc/wBdh6vJz/imagen04.jpg",
        category: "Perfume",
        description: "El eau de parfum eau de parfum Y Men de Yves Saint Laurent te permite disfrutar de su aroma durante mucho tiempo.",
        new_price: "90.50",
        old_price: "110.20",
        id: "4"
    },
    {
        createdAt: "2026-04-17T08:42:19.033Z",
        title: "Yanbal Total Block",
        image: "https://i.postimg.cc/5tMwx0vL/imagen05.png",
        category: "Cremas",
        description: "La línea Total Block tiene todo lo que los dermatólogos buscan en un protector solar y más.",
        new_price: "80.70",
        old_price: "100.00",
        id: "5"
    },
    {
        createdAt: "2026-04-17T02:48:40.537Z",
        title: "Head & Shoulders Cool Menthol Shampoo",
        image: "https://i.postimg.cc/vmdWQB9n/imagen06.png",
        category: "Shampoo",
        description: "Shampoo anticaspa con mentol que brinda frescura intensa y limpieza profunda del cuero cabelludo.",
        new_price: "45.50",
        old_price: "60.00",
        id: "6"
    },
    {
        createdAt: "2026-04-17T10:13:12.568Z",
        title: "Pantene Pro-V Shampoo Hidratación",
        image: "https://i.postimg.cc/KYynZzLg/imagen07.png",
        category: "Shampoo",
        description: "Shampoo nutritivo que fortalece el cabello y lo deja suave, brillante y manejable.",
        new_price: "42.00",
        old_price: "55.00",
        id: "7"
    },
    {
        createdAt: "2026-04-16T19:31:28.504Z",
        title: "Tío Nacho Shampoo Antiedad con Jalea Real",
        image: "https://i.postimg.cc/s2RpVXS1/imagen08.jpg",
        category: "Shampoo",
        description: "Shampoo enriquecido con jalea real que ayuda a fortalecer el cabello y prevenir signos de envejecimiento capilar.",
        new_price: "58.90",
        old_price: "75.00",
        id: "8"
    },
    {
        createdAt: "2026-04-16T19:34:53.892Z",
        title: "Nivea Creme Hidratante",
        image: "https://i.postimg.cc/MG8yWTRM/imagen09.jpg",
        category: "Cremas",
        description: "Crema hidratante clásica ideal para todo tipo de piel, proporciona humectación profunda y duradera.",
        new_price: "35.00",
        old_price: "50.60",
        id: "9"
    },
    {
        createdAt: "2026-04-17T14:29:23.093Z",
        title: "Eucerin DermoPure Oil Control Exfoliante",
        image: "https://i.postimg.cc/R0zcMFfw/imagen10.jpg",
        category: "Cremas",
        description: "Exfoliante facial que limpia profundamente los poros, elimina impurezas y controla el exceso de grasa.",
        new_price: "72.30",
        old_price: "90.00",
        id: "10"
    }
]

export default function Home() {
  return (
    <div>
      <main>
        {product.map( (pro) => {
          return <ProductCard key={pro.id} producto={pro}/>
        })}
      </main>
    </div>
  );
}
