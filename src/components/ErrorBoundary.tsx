import {
  Component,
  type CSSProperties,
  type ErrorInfo,
  type ReactNode,
} from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

const divStyle: CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  marginBottom: "60px",
};

const imgStyle: CSSProperties = {
  objectFit: "cover",
  overflow: "hidden",
  marginBottom: "60px",
  width: "500px",
  maxWidth: "90vw",
};

const pStyle: CSSProperties = {
  margin: "0",
};

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Uncaught render error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={divStyle}>
          <img
            style={imgStyle}
            src="https://user-images.githubusercontent.com/73386100/212576328-b8fedebd-888e-4537-96fc-cb2b985414a7.jpg"
            alt="Something went wrong"
          />
          <h2>Aaaah! Something went wrong</h2>
          <p style={pStyle}>Brace yourself till we get the error fixed.</p>
          <p>You may also refresh the page or try again later</p>
        </div>
      );
    }
    return this.props.children;
  }
}
