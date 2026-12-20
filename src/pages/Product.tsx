import { useAuth0 } from "@auth0/auth0-react";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore/lite";
import {
  type ChangeEvent,
  type CSSProperties,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import Recommended from "@/components/Recommended";
import { useStore } from "@/context/StoreContext";
import { db } from "@/firebase-config";
import type { CartProduct, Product } from "@/types/product";
import {
  formatFirebaseError,
  formatPrice,
  toPriceNumber,
  toProductDocument,
} from "@/types/product";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { products } = useStore();

  const stateProduct = location.state as Product | null;
  const product =
    stateProduct ?? products.find((item) => item.id === id) ?? null;

  if (!product) {
    return (
      <div className="cartEmptyContainer">
        <h3>Product not found</h3>
        <Link to="/collections">Back to collections</Link>
      </div>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { refetchProducts, setNotifyCart, isAdmin } = useStore();
  const { user, isAuthenticated, loginWithRedirect } = useAuth0();

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [buttonText, setButtonText] = useState("Edit");
  const [readOnly, setReadOnly] = useState(true);
  const [textareaHeight, setTextareaHeight] = useState<CSSProperties>({});
  const [warning, setWarning] = useState("");
  const [productProps, setProductProps] = useState({
    name: product.name,
    price: formatPrice(product.price),
    details: product.details,
  });
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      setTextareaHeight({ height: `${textareaRef.current.scrollHeight}px` });
    }
  }, []);

  async function changeData() {
    if (!db) return;
    if (
      !productProps.price ||
      !productProps.name.trim() ||
      !productProps.details.trim()
    ) {
      setWarning("Fill all fields!!");
      return;
    }

    if (productProps.details.trim().length < 50) {
      setWarning("Details should be well described!");
      return;
    }

    if (toPriceNumber(productProps.price) <= 0) {
      setWarning("Price must be greater than 0");
      return;
    }

    const updatedDoc = toProductDocument({
      ...product,
      name: productProps.name.trim(),
      price: formatPrice(productProps.price),
      details: productProps.details.trim(),
    });

    try {
      await setDoc(doc(db, "products", product.id), updatedDoc);
    } catch (err) {
      setWarning(formatFirebaseError(err));
      setReadOnly(true);
      setButtonText("Edit");
      return;
    }

    await refetchProducts();
    alert("Successfully Edited");
    navigate("/collections");
  }

  function editData() {
    if (buttonText === "Edit") {
      setReadOnly(false);
      setButtonText("Save");
    } else {
      void changeData();
    }
  }

  async function addToCart() {
    if (!isAuthenticated || !user?.email) {
      await loginWithRedirect();
      return;
    }
    if (!db) return;

    setIsAddingToCart(true);
    try {
      let productQuantity = 1;
      const docRef = doc(db, user.email, product.id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        productQuantity =
          ((docSnap.data() as Partial<CartProduct>).quantity ?? 0) + 1;
      }

      await setDoc(docRef, {
        ...toProductDocument(product),
        quantity: productQuantity,
      });
      setNotifyCart((prev) => prev + 1);
    } catch (err) {
      setWarning(formatFirebaseError(err));
    } finally {
      setIsAddingToCart(false);
    }
  }

  async function removeProduct() {
    if (!db) return;
    try {
      await deleteDoc(doc(db, "products", product.id));
    } catch (err) {
      setWarning(formatFirebaseError(err));
      return;
    }

    await refetchProducts();
    navigate("/collections");
  }

  function editable(isReadOnly: boolean, text: string) {
    setReadOnly(isReadOnly);
    setButtonText(text);
  }

  function handleDetailsChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setProductProps((prev) => ({ ...prev, details: event.target.value }));
    setTextareaHeight({ height: `${event.target.scrollHeight}px` });
  }

  return (
    <>
      <div className="productPage">
        <div>
          <img className="primaryImage" src={product.img1} alt={product.name} />
          <img
            className="additionalImages"
            src={product.img2}
            alt={`${product.name} view 2`}
          />
          <img
            className="additionalImages"
            src={product.img3}
            alt={`${product.name} view 3`}
          />
          <img
            className="additionalImages"
            src={product.img4}
            alt={`${product.name} view 4`}
          />
        </div>

        <div className="productDescription">
          <input
            id="name1"
            readOnly={readOnly}
            onChange={(event) =>
              setProductProps((prev) => ({ ...prev, name: event.target.value }))
            }
            value={productProps.name}
          />
          <div>
            <p style={{ display: "inline", fontSize: "20px" }}>$</p>
            <input
              id="price1"
              readOnly={readOnly}
              onChange={(event) =>
                setProductProps((prev) => ({
                  ...prev,
                  price: event.target.value,
                }))
              }
              type="number"
              step="0.01"
              min="0.01"
              value={productProps.price}
            />
          </div>
          <button
            type="button"
            disabled={isAddingToCart}
            style={{
              backgroundColor: isAddingToCart
                ? "rgb(104, 110, 156)"
                : "rgb(32, 37, 75)",
            }}
            onClick={() => void addToCart()}
            className="addToCart"
          >
            Add to cart
          </button>
          <h4 className="detailsHeader">Details</h4>
          <textarea
            ref={textareaRef}
            style={{ ...textareaHeight, resize: "none" }}
            readOnly={readOnly}
            onChange={handleDetailsChange}
            value={productProps.details}
          />

          {warning && (
            <p style={{ color: "red", textAlign: "center" }}>{warning}</p>
          )}

          {isAdmin && (
            <>
              <button
                type="button"
                className="addToCart"
                id="editButton"
                onClick={editData}
              >
                {buttonText}
              </button>
              <button
                type="button"
                className="addToCart"
                onClick={() => void removeProduct()}
              >
                Remove
              </button>
            </>
          )}
        </div>
      </div>
      <Recommended editable={editable} />
    </>
  );
}
