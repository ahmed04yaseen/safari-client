import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Suppliers from "./pages/Suppliers";
import DashboardLayout from "./layout/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Languages from "./pages/Languages";
import Bookings from "./pages/Bookings";
import AddBooking from "./pages/AddBooking";
import Users from "./pages/Users";
// import DashboardLayout from "./layout/DashboardLayout";


function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/languages" element={<Languages />} />
          <Route path="/users" element={<Users />} />
          <Route path="/add-booking" element={<AddBooking />} />
        
        </Route>
      </Route>
    </Routes>
  );
}

export default App;