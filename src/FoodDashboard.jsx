import FoodCart from "./component/FoodCart";

export default function FoodDashboard() {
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
    </div>
  );
}
