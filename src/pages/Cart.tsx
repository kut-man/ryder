import { useAuth0 } from "@auth0/auth0-react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore/lite";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import CheckOutModal from "@/components/CheckOutModal";
import Recommended from "@/components/Recommended";
import Selected from "@/components/Selected";
import { useStore } from "@/context/StoreContext";
import { db } from "@/firebase-config";
import type { CartProduct } from "@/types/product";
import { formatPrice, toPriceNumber, toProductDocument } from "@/types/product";

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartProduct[]>([]);
  const [loadedForEmail, setLoadedForEmail] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { setNotifyCart, getCartProductsQuantity } = useStore();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth0();
  const userEmail = user?.email ?? null;
  const canLoadCart = Boolean(
    !authLoading && isAuthenticated && userEmail && db
  );

  useEffect(() => {
    if (!canLoadCart || !userEmail || !db) return;

    const firestore = db;
    const email = userEmail;
    let active = true;

    void getDocs(collection(firestore, email)).then((data) => {
      if (!active) return;
      setCartItems(
        data.docs.map((docSnap) => ({
          ...(docSnap.data() as CartProduct),
          id: docSnap.id,
        }))
      );
      setLoadedForEmail(email);
    });

    return () => {
      active = false;
    };
  }, [canLoadCart, userEmail]);

  const activeItems = useMemo(
    () => (canLoadCart && loadedForEmail === userEmail ? cartItems : []),
    [canLoadCart, loadedForEmail, userEmail, cartItems]
  );
  const isLoading =
    authLoading || (canLoadCart && loadedForEmail !== userEmail);

  const totalPrice = useMemo(
    () =>
      activeItems.reduce(
        (acc, cur) => acc + cur.quantity * toPriceNumber(cur.price),
        0
      ),
    [activeItems]
  );

  async function alterProductQuantity(
    product: CartProduct,
    actualAmount: number
  ) {
    if (!db || !userEmail) return;
    await setDoc(doc(db, userEmail, product.id), {
      ...toProductDocument(product),
      quantity: actualAmount,
    });
  }

  async function removeProductFromCart(id: string) {
    if (!db || !userEmail) return;
    setCartItems((prev) => prev.filter((obj) => obj.id !== id));
    await deleteDoc(doc(db, userEmail, id));
    await getCartProductsQuantity();
  }

  function changeQuantity(id: string, delta: number) {
    setNotifyCart((prev) => prev + delta);
    setCartItems((prev) =>
      prev.map((obj) => {
        if (obj.id !== id) return obj;
        const actualAmount = obj.quantity + delta;
        void alterProductQuantity(obj, actualAmount);
        return { ...obj, quantity: actualAmount };
      })
    );
  }

  return (
    <div>
      {!isLoading ? (
        activeItems.length > 0 ? (
          <div style={{ width: "90vw", margin: "auto" }}>
            <div className="grid-container">
              <div className="item1">Your cart</div>
              <div className="item2">
                <Link to="/collections">Continue shopping</Link>
              </div>
              <div className="item3">PRODUCT</div>
              <div className="item4">PRICE</div>
              <div className="item5">QUANTITY</div>
              <div className="item6">TOTAL:</div>
            </div>

            <div className="itemsContainer">
              {activeItems.map((product) => (
                <Selected
                  key={product.id}
                  product={product}
                  removeProductFromCart={(id) => void removeProductFromCart(id)}
                  changeProductQuantity={changeQuantity}
                />
              ))}
            </div>

            <div className="checkOutContainer">
              <span>
                Subtotal
                <p>${formatPrice(totalPrice)} USD</p>
              </span>
              <p>Tax included. Shipping calculated at checkout.</p>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="checkOutButton"
              >
                Check out
              </button>

              {isOpen && (
                <CheckOutModal
                  total={totalPrice}
                  product={activeItems}
                  onClose={() => setIsOpen(false)}
                />
              )}
            </div>
          </div>
        ) : (
          <div className="cartEmptyContainer">
            <h3>Your cart is empty</h3>
            <Link to="/collections">Continue shopping</Link>
          </div>
        )
      ) : (
        <div className="cartEmptyContainer">
          <h3>Loading...</h3>
        </div>
      )}
      <Recommended />
    </div>
  );
}
