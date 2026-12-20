import { zodResolver } from "@hookform/resolvers/zod";
import { addDoc, collection } from "firebase/firestore/lite";
import { type CSSProperties, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useStore } from "@/context/StoreContext";
import { db } from "@/firebase-config";
import { formatFirebaseError, formatPrice } from "@/types/product";

const imageUrlSchema = z
  .string()
  .trim()
  .min(1, "Image is required")
  .pipe(z.url("Invalid URL"));

const addProductSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  price: z
    .string()
    .trim()
    .min(1, "Price is required")
    .refine(
      (val) => Number.isFinite(Number(val)) && Number(val) > 0,
      "Price must be greater than 0"
    ),
  details: z.string().trim().min(1, "Description is required"),
  img1: imageUrlSchema,
  img2: imageUrlSchema,
  img3: imageUrlSchema,
  img4: imageUrlSchema,
});

type AddProductFormValues = z.infer<typeof addProductSchema>;

const defaultValues: AddProductFormValues = {
  name: "",
  price: "",
  details: "",
  img1: "",
  img2: "",
  img3: "",
  img4: "",
};

export default function AddProduct() {
  const { refetchProducts } = useStore();
  const [status, setStatus] = useState<{
    value: string;
    style: CSSProperties;
  }>({
    value: "",
    style: { color: "red" },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddProductFormValues>({
    resolver: zodResolver(addProductSchema),
    defaultValues,
  });

  async function submitData(data: AddProductFormValues) {
    if (!db) {
      setStatus({
        style: { color: "red" },
        value: "Firebase is not configured",
      });
      return;
    }

    try {
      await addDoc(collection(db, "products"), {
        name: data.name,
        price: formatPrice(data.price),
        details: data.details,
        img1: data.img1,
        img2: data.img2,
        img3: data.img3,
        img4: data.img4,
      });
    } catch (err) {
      setStatus({
        style: { color: "red" },
        value: formatFirebaseError(err),
      });
      return;
    }

    setStatus({ style: { color: "green" }, value: "Success!!" });
    await refetchProducts();
    reset();
    alert("Success. Product added to Database!");
  }

  return (
    <form className="addProduct" onSubmit={handleSubmit(submitData)} noValidate>
      <div>
        <div className="productDetails">
          <input {...register("name")} placeholder="Name" />
          <div className="addProductError">
            {errors.name && <span>{errors.name.message}</span>}
          </div>

          <input
            type="number"
            step="0.01"
            min="0.01"
            {...register("price")}
            placeholder="Price"
          />
          <div className="addProductError">
            {errors.price && <span>{errors.price.message}</span>}
          </div>

          <textarea {...register("details")} placeholder="Description" />
          <div className="addProductError">
            {errors.details && <span>{errors.details.message}</span>}
          </div>
        </div>

        <div className="inputImgLink">
          <input {...register("img1")} placeholder="Image URL" />
          <div className="addProductErrorURL">
            {errors.img1 && <span>{errors.img1.message}</span>}
          </div>

          <input {...register("img2")} placeholder="Image URL" />
          <div className="addProductErrorURL">
            {errors.img2 && <span>{errors.img2.message}</span>}
          </div>

          <input {...register("img3")} placeholder="Image URL" />
          <div className="addProductErrorURL">
            {errors.img3 && <span>{errors.img3.message}</span>}
          </div>

          <input {...register("img4")} placeholder="Image URL" />
          <div className="addProductErrorURL">
            {errors.img4 && <span>{errors.img4.message}</span>}
          </div>
        </div>
      </div>
      <span style={{ display: "block", textAlign: "center", ...status.style }}>
        {status.value}
      </span>
      <button type="submit" disabled={isSubmitting}>
        Submit
      </button>
    </form>
  );
}
