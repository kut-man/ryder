import { Link } from "react-router-dom";
import type { Product } from "@/types/product";
import { formatPrice } from "@/types/product";
import "./style.css";

interface ProductsProps {
  product: Product;
}

export default function Products({ product }: ProductsProps) {
  return (
    <div className="clothes_img">
      <Link
        to={`/product/${product.id}`}
        state={product}
        className="clothes_img_container"
      >
        <img
          className="clothes_default_img"
          src={product.img1}
          alt={product.name}
        />
        <img
          className="clothes_alt_img"
          src={product.img2}
          alt={product.name}
        />
      </Link>
      <p className="clothes_name">{product.name}</p>
      <h4 className="clothes_price">${formatPrice(product.price)}</h4>
    </div>
  );
}
