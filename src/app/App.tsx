import { Navigate, Route, Routes } from "react-router-dom";
import { UsersPage } from "@/features/users/pages/UsersPage";

export function App() {
  return (
    <Routes>
      <Route path="/users" element={<UsersPage />} />
      <Route path="*" element={<Navigate replace to="/users" />} />
    </Routes>
  );
}
