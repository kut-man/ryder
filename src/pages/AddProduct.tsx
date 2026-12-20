import { addDoc, collection } from "firebase/firestore";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";
import { type CSSProperties, useState } from "react";
import * as Yup from "yup";
import { useStore } from "@/context/StoreContext";
import { db } from "@/firebase-config";
import { formatFirebaseError, formatPrice } from "@/types/product";

interface AddProductFormValues {
  name: string;
  price: string;
  details: string;
  img1: string;
  img2: string;
  img3: string;
  img4: string;
}

const initialValues: AddProductFormValues = {
  name: "",
  price: "",
  details: "",
  img1: "",
  img2: "",
  img3: "",
  img4: "",
};

const validationSchema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  price: Yup.number()
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  details: Yup.string().trim().required("Description is required"),
  img1: Yup.string().required("Image is required").url("Invalid URL"),
  img2: Yup.string().required("Image is required").url("Invalid URL"),
  img3: Yup.string().required("Image is required").url("Invalid URL"),
  img4: Yup.string().required("Image is required").url("Invalid URL"),
});

export default function AddProduct() {
  const { refetchProducts } = useStore();
  const [status, setStatus] = useState<{
    value: string;
    style: CSSProperties;
  }>({
    value: "",
    style: { color: "red" },
  });

  async function submitData(
    data: AddProductFormValues,
    helpers: FormikHelpers<AddProductFormValues>
  ) {
    if (!db) {
      setStatus({
        style: { color: "red" },
        value: "Firebase is not configured",
      });
      return;
    }

    try {
      await addDoc(collection(db, "products"), {
        name: data.name.trim(),
        price: formatPrice(data.price),
        details: data.details.trim(),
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
    helpers.resetForm();
    alert("Success. Product added to Database!");
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={submitData}
      validationSchema={validationSchema}
    >
      {() => (
        <Form className="addProduct">
          <div>
            <div className="productDetails">
              <Field name="name" placeholder="Name" />
              <div className="addProductError">
                <ErrorMessage name="name" component="span" />
              </div>

              <Field
                type="number"
                step="0.01"
                min="0.01"
                name="price"
                placeholder="Price"
              />
              <div className="addProductError">
                <ErrorMessage name="price" component="span" />
              </div>

              <Field name="details" as="textarea" placeholder="Description" />
              <div className="addProductError">
                <ErrorMessage name="details" component="span" />
              </div>
            </div>

            <div className="inputImgLink">
              <Field name="img1" placeholder="Image URL" />
              <div className="addProductErrorURL">
                <ErrorMessage name="img1" component="span" />
              </div>
              <Field name="img2" placeholder="Image URL" />
              <div className="addProductErrorURL">
                <ErrorMessage name="img2" component="span" />
              </div>
              <Field name="img3" placeholder="Image URL" />
              <div className="addProductErrorURL">
                <ErrorMessage name="img3" component="span" />
              </div>
              <Field name="img4" placeholder="Image URL" />
              <div className="addProductErrorURL">
                <ErrorMessage name="img4" component="span" />
              </div>
            </div>
          </div>
          <span
            style={{ display: "block", textAlign: "center", ...status.style }}
          >
            {status.value}
          </span>
          <button type="submit">Submit</button>
        </Form>
      )}
    </Formik>
  );
}
