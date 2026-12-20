import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef, useState } from "react";
import { BiShoppingBag, BiUser } from "react-icons/bi";
import { BsPlusLg } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import "./style.css";

interface NavbarProps {
  isAdmin: boolean;
  isAuth: boolean;
  notifyCart: number;
}

export default function Navbar({ isAdmin, isAuth, notifyCart }: NavbarProps) {
  const { loginWithRedirect, isLoading } = useAuth0();
  const navigate = useNavigate();
  const lastScrollRef = useRef(0);
  const notifyCartRef = useRef(notifyCart);
  const [hiddenAtCount, setHiddenAtCount] = useState<number | null>(null);

  useEffect(() => {
    notifyCartRef.current = notifyCart;
  }, [notifyCart]);

  useEffect(() => {
    const handleScroll = () => {
      const coordinates = document.documentElement.scrollTop;
      if (coordinates < 10) {
        setHiddenAtCount(null);
      } else if (coordinates !== lastScrollRef.current) {
        const scrollingDown = coordinates > lastScrollRef.current;
        setHiddenAtCount(scrollingDown ? notifyCartRef.current : null);
      }
      lastScrollRef.current = coordinates <= 0 ? 0 : coordinates;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHidden = hiddenAtCount !== null && hiddenAtCount === notifyCart;

  return (
    <div
      id="nav-container"
      className={isHidden ? "nav-container nav-hidden" : "nav-container"}
    >
      <Link className="shop-link" to="/collections">
        Shop
      </Link>
      <Link className="brand" to="/">
        RYDER
      </Link>
      <div className="icons">
        {isAdmin && (
          <Link to="/addproduct" aria-label="Add product">
            <BsPlusLg className="add_icon" />
          </Link>
        )}
        {isAuth ? (
          <>
            <Link to="/user" aria-label="Profile">
              <BiUser className="main_icons" />
            </Link>
            <Link to="/cart" aria-label="Cart">
              <BiShoppingBag className="main_icons" />
            </Link>
          </>
        ) : (
          <button type="button" onClick={() => void loginWithRedirect()}>
            {isLoading ? "Loading..." : "Sign In"}
          </button>
        )}

        {notifyCart > 0 && (
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="cart-badge"
            aria-label={`${notifyCart} items in cart`}
          >
            <span>{notifyCart}</span>
          </button>
        )}
      </div>
    </div>
  );
}
