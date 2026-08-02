import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import SundaySchool from "./F/SundaySchool";
import AdminLogin from "./F/AdminLogin";
import Dashboard from "./F/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/SundaySchool" element={<SundaySchool />} />

      {/* صفحة الدخول مخفية عمدًا — مفيش أي رابط ليها في المنيو أو أي مكان تاني بالموقع */}
      <Route path="/church-portal-7k2x9" element={<AdminLogin />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
