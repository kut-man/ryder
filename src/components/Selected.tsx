import { Trash2 } from "lucide-react";
import { Link } from "react-router";
import type { CartProduct } from "@/types/product";
import { formatPrice, toPriceNumber } from "@/types/product";

interface SelectedProps {
  product: CartProduct;
  changeProductQuantity: (id: string, delta: number) => void;
  removeProductFromCart: (id: string) => void;
}

export default function Selected({
  product,
  changeProductQuantity,
  removeProductFromCart,
}: SelectedProps) {
  const unitPrice = toPriceNumber(product.price);

  function remove() {
    removeProductFromCart(product.id);
  }

  function changeAmount(increase: boolean) {
    if (product.quantity <= 1 && !increase) {
      remove();
    } else if (increase && product.quantity < 50) {
      changeProductQuantity(product.id, 1);
    } else if (!increase) {
      changeProductQuantity(product.id, -1);
    }
  }

  return (
    <div className="selContainer">
      <img className="selPhoto" src={product.img1} alt={product.name} />
      <Link to={`/product/${product.id}`} state={product} className="selName">
        {product.name}
      </Link>

      <div className="selPrice">
        <h6>${formatPrice(unitPrice + 10)}</h6>
        <h6>${formatPrice(unitPrice)}</h6>
      </div>

      <div className="selQuantity">
        <button
          type="button"
          onClick={() => changeAmount(false)}
          aria-label={`Decrease quantity of ${product.name}`}
        >
          -
        </button>
        <h6 style={{ marginTop: "9px" }}>{product.quantity}</h6>
        <button
          type="button"
          onClick={() => changeAmount(true)}
          aria-label={`Increase quantity of ${product.name}`}
        >
          +
        </button>
      </div>

      <div className="selTotal">
        <h6 className="totalH6">
          ${formatPrice(unitPrice * product.quantity)}
        </h6>
        <button
          type="button"
          onClick={remove}
          className="icon-button"
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
