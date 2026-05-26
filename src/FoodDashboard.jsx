import { useState } from "react";
import FoodCart from "./component/FoodCart";

export default function FoodDashboard() {
  const [pembayaran, setPembayaran] = useState("");

  const menuData = [
    { id: "m1", name: "Sorgum Rice Bowl", price: 25000 },
    { id: "m2", name: "Roti Bakar Sorgum", price: 15000 },
    { id: "m3", name: "Es Susu Sorgum", price: 12000 },
  ];
  return (
    <div>
      <h1>Food Dashboard</h1>
      {menuData.map(item => (
        <FoodCart key={item.id} nama={item.name} harga={item.price} />
      ))}
      <div>
        <p>Tipe Pembayaran: {pembayaran}</p>
        <button onClick={() => setPembayaran("Cash")}>Cash</button>
        <button onClick={() => setPembayaran("E-Wallet")}>E-Wallet</button>
      </div>
      <button onClick={() =>{
        if (pembayaran) {
          alert(`Pembayaran berhasil dengan metode ${pembayaran}`);
        } else {
          alert("Silakan pilih metode pembayaran terlebih dahulu");
        }}}>Bayar</button>
    </div>
  );
}
