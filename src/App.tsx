import { useAuth0 } from "@auth0/auth0-react";
import { collection, getDocs } from "firebase/firestore";
import {
  lazy,
  type ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import { StoreContext } from "@/context/StoreContext";
import { db } from "@/firebase-config";
import Footer from "@/layout/Footer";
import Navbar from "@/layout/Navbar";
import Treadmill from "@/layout/Treadmill";
import Home from "@/pages/Home";
import type { CartProduct, Product } from "@/types/product";
import "@/components/style.css";
import "@/pages/style.css";

const Collections = lazy(() => import("@/pages/Collections"));
const Cart = lazy(() => import("@/pages/Cart"));
const AddProduct = lazy(() => import("@/pages/AddProduct"));
const ProductPage = lazy(() => import("@/pages/Product"));
const Profile = lazy(() => import("@/pages/Profile"));

async function queryProducts(): Promise<Product[]> {
  if (!db) return [];
  const fetchedData = await getDocs(collection(db, "products"));
  return fetchedData.docs.map((docSnap) => ({
    ...(docSnap.data() as Omit<Product, "id">),
    id: docSnap.id,
  }));
}

async function queryCartQuantity(email: string): Promise<number> {
  if (!db) return 0;
  const data = await getDocs(collection(db, email));
  return data.docs.reduce(
    (acc, cur) => acc + ((cur.data() as Partial<CartProduct>).quantity ?? 0),
    0
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);
  return null;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <ErrorBoundary key={pathname}>{children}</ErrorBoundary>;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [notifyCart, setNotifyCart] = useState(0);
  const { user, isAuthenticated } = useAuth0();
  const userEmail = user?.email;

  const isAdmin = Boolean(
    isAuthenticated &&
    userEmail &&
    import.meta.env.VITE_ADMIN_EMAIL &&
    userEmail === import.meta.env.VITE_ADMIN_EMAIL
  );

  const fetchProducts = useCallback(async () => {
    const items = await queryProducts();
    setProducts(items);
  }, []);

  const getCartProductsQuantity = useCallback(async () => {
    if (!userEmail) {
      setNotifyCart(0);
      return;
    }
    const total = await queryCartQuantity(userEmail);
    setNotifyCart(total);
  }, [userEmail]);

  useEffect(() => {
    let active = true;
    void queryProducts().then((items) => {
      if (active) setProducts(items);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated || !userEmail) return;
    let active = true;
    void queryCartQuantity(userEmail).then((total) => {
      if (active) setNotifyCart(total);
    });
    return () => {
      active = false;
    };
  }, [isAuthenticated, userEmail]);

  const contextData = useMemo(
    () => ({
      products,
      refetchProducts: fetchProducts,
      setNotifyCart,
      getCartProductsQuantity,
      isAdmin,
    }),
    [products, fetchProducts, getCartProductsQuantity, isAdmin]
  );

  return (
    <div className="App">
      <Treadmill />
      <HashRouter>
        <ScrollToTop />
        <Navbar
          isAdmin={isAdmin}
          isAuth={isAuthenticated}
          notifyCart={isAuthenticated ? notifyCart : 0}
        />
        <RoutedErrorBoundary>
          <StoreContext.Provider value={contextData}>
            <Suspense
              fallback={
                <div className="cartEmptyContainer">
                  <h3>Loading...</h3>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/addproduct" element={<AddProduct />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/user" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </StoreContext.Provider>
        </RoutedErrorBoundary>
      </HashRouter>
      <Footer />
    </div>
  );
}
