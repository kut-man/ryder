import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { FiShoppingCart } from "react-icons/fi";
import type { CartProduct } from "@/types/product";
import { formatPrice, toPriceNumber } from "@/types/product";
import Form from "./Form";

interface CheckOutModalProps {
  onClose: () => void;
  product: CartProduct[];
  total: number;
}

export default function CheckOutModal({
  onClose,
  product,
  total,
}: CheckOutModalProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [orderSummaryHeight, setOrderSummaryHeight] = useState<number | null>(
    null
  );
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    if (summaryRef.current) {
      setOrderSummaryHeight(summaryRef.current.scrollHeight);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const portalRoot = document.getElementById("portal") ?? document.body;

  return createPortal(
    <div
      id="clickbox"
      className="orderContainer"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="dropDown"
        aria-expanded={isExpanded}
      >
        <FiShoppingCart />
        <span>
          Show order summary {isExpanded ? <BiChevronUp /> : <BiChevronDown />}
        </span>
      </button>

      <div
        ref={summaryRef}
        id="orderSummary"
        style={{
          height: isExpanded
            ? orderSummaryHeight !== null
              ? `${orderSummaryHeight}px`
              : "auto"
            : "0",
          paddingTop: isExpanded ? "30px" : "0",
        }}
        data-expanded={isExpanded}
        className="orderSummary"
      >
        {product.map((item) => (
          <div key={item.id} className="orderProducts">
            <div>
              <img src={item.img1} alt={item.name} />
              <span>{item.quantity}</span>
              <p>{item.name}</p>
            </div>
            <p>${formatPrice(toPriceNumber(item.price) * item.quantity)}</p>
          </div>
        ))}

        <div className="orderPrice">
          <input
            className="gridItem1"
            placeholder="Gift card or discount code"
            type="text"
          />
          <button type="button" className="gridItem2">
            Apply
          </button>

          <p className="gridItem3">Subtotal</p>
          <p className="gridItem4">${formatPrice(total)}</p>

          <p className="gridItem5">Shipping</p>
          <p className="gridItem6">Calculated at next step</p>

          <p className="gridItem7">Total</p>
          <h4 className="gridItem8">${formatPrice(total)}</h4>
        </div>
      </div>

      <Form onClose={onClose} />
    </div>,
    portalRoot
  );
}
