import { ChevronLeft } from "lucide-react";

interface FormProps {
  onClose: () => void;
}

export default function Form({ onClose }: FormProps) {
  return (
    <form className="addressForm" onSubmit={(e) => e.preventDefault()}>
      <h5>Shipping address</h5>
      <select name="countries" defaultValue="Australia">
        <option value="Australia">Australia</option>
        <option value="Canada">Canada</option>
        <option value="England">England</option>
        <option value="Germany">Germany</option>
        <option value="Ireland">Ireland</option>
        <option value="Italy">Italy</option>
        <option value="Netherlands">Netherlands</option>
        <option value="New Zealand">New Zealand</option>
        <option value="Poland">Poland</option>
        <option value="Russia">Russia</option>
        <option value="Singapore">Singapore</option>
        <option value="USA">USA</option>
      </select>

      <div>
        <input placeholder="First name" type="text" />
        <input placeholder="Last name" type="text" />
      </div>

      <input placeholder="Company (optional)" type="text" />
      <input placeholder="Address" type="text" />
      <input placeholder="Apartment, suite, etc. (optional)" type="text" />

      <div>
        <input placeholder="Postal code" type="text" />
        <input placeholder="City" type="text" />
      </div>

      <input placeholder="Phone" type="tel" />
      <div className="orderButtons">
        <button type="button" onClick={onClose}>
          <ChevronLeft size={16} />
          Return to cart
        </button>
        <button
          type="button"
          onClick={() =>
            alert(
              "THIS WEBSITE HAS BEEN DEVELOPED FOR EDUCATIONAL PURPOSES ONLY!!! ORIGINAL WEBSITE OF THIS SHOP: ryderlabel.com"
            )
          }
        >
          Continue To Shopping
        </button>
      </div>
    </form>
  );
}
