export interface Product {
  id: string;
  name: string;
  price: string | number;
  details: string;
  img1: string;
  img2: string;
  img3: string;
  img4: string;
}

export type ProductDocument = Omit<Product, "id">;

export interface CartProduct extends Product {
  quantity: number;
}

export function toProductDocument(product: Product): ProductDocument {
  return {
    name: product.name,
    price: formatPrice(product.price),
    details: product.details,
    img1: product.img1,
    img2: product.img2,
    img3: product.img3,
    img4: product.img4,
  };
}

export function toPriceNumber(price: string | number): number {
  const parsed = typeof price === "number" ? price : Number.parseFloat(price);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatPrice(price: string | number): string {
  return toPriceNumber(price).toFixed(2);
}

export function formatFirebaseError(err: unknown): string {
  const raw =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code: unknown }).code)
      : err instanceof Error
        ? err.message
        : "Something went wrong";
  const cleaned = raw.replaceAll("-", " ") + "!!";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}
