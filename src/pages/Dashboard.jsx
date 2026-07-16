import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { roles, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button onClick={logout} className="text-red-600 text-sm">Log out</button>
      </div>
      <p className="text-gray-600">Logged in as: {roles.join(", ")}</p>
      <p className="text-gray-400 text-sm mt-2">Pet profiles, bookings, etc. coming Day 2+</p>
    </div>
  );
}