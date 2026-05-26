import FoodDashboard from "./FoodDashboard";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}>
        <FoodDashboard />
      </div>
  );
}
