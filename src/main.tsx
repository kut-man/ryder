import {
  Auth0Context,
  Auth0Provider,
  initialContext,
} from "@auth0/auth0-react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const domain = import.meta.env.VITE_AUTH0_DOMAIN;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
const redirectUri =
  import.meta.env.VITE_ORIGIN_URI ||
  `${window.location.origin}${import.meta.env.BASE_URL}`;

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found");
}

const unconfiguredAuth0Context = {
  ...initialContext,
  isLoading: false,
  loginWithRedirect: async () => {
    alert(
      "Auth0 is not configured. Set VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID in .env."
    );
  },
  logout: async () => {},
  getAccessTokenSilently: (async () =>
    "") as typeof initialContext.getAccessTokenSilently,
};

const app =
  domain && clientId ? (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: redirectUri,
      }}
      cacheLocation="localstorage"
    >
      <App />
    </Auth0Provider>
  ) : (
    <Auth0Context.Provider value={unconfiguredAuth0Context}>
      <App />
    </Auth0Context.Provider>
  );

createRoot(rootElement).render(<StrictMode>{app}</StrictMode>);
