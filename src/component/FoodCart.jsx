import {useState} from "react";

export default function FoodCart({nama, harga}) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div style={{
        border: "1px solid #ccc",
        borderRadius: '5px',
        padding: "10px",
        margin: "10px",
        display: "flex",
    }}>

      <div>
        <h2>{nama}</h2>
        <p>Price: Rp {harga}</p>
      </div>

      <div style={{
        display: "flex",
        gap: "10px",
        marginLeft: "auto",
        alignItems: "center",
      }}>
        <button onClick={() => setQuantity(quantity + 1)}>+</button>
        <span>{quantity}</span>
        <button onClick={() => {
            if (quantity > 0) {
                setQuantity(quantity - 1);
            }
        }}>-</button>
      </div>

    </div>
  );
}
