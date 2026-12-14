import { Routes, Route } from "react-router-dom";
import ActivityDetails from "./activities/ActivityDetails";
import Register from "./auth/Register";
import Login from "./auth/Login";
import ActivitiesPage from "./activities/ActivitiesPage";
import Error404 from "./Error404.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/activities" element={<ActivitiesPage />} />
      <Route path="*" element={<Error404 />} />
      <Route path="/activities" element={<ActivitiesPage />} />
      <Route path="/activities/:id" element={<ActivityDetails />} />
    </Routes>
  );
}
