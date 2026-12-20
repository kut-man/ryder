import { Link } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/types/product";

interface RecommendedProps {
  editable?: (readOnly: boolean, text: string) => void;
}

export default function Recommended({ editable }: RecommendedProps) {
  const { products } = useStore();
  const recommendedClothesData = products.slice(0, 4);

  return (
    <div>
      <h1 className="recommendedHeader">You may also like</h1>
      <div className="recommendationContainer">
        {recommendedClothesData.map((clothe) => (
          <div className="product_image" key={clothe.id}>
            <Link
              to={`/product/${clothe.id}`}
              state={clothe}
              onClick={() => editable?.(true, "Edit")}
              className="default_image_container"
            >
              <img
                className="default_image"
                src={clothe.img1}
                alt={clothe.name}
              />
            </Link>
            <p className="clothes_name">{clothe.name}</p>
            <h4 className="clothes_price">${formatPrice(clothe.price)}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
