import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ShieldCheck } from "lucide-react";

const API_URL = "http://localhost:5000/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!code.trim()) {
      setError("اكتب الكود الأول");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "حصل خطأ، حاول تاني");
        setLoading(false);
        return;
      }

      // بنخزن التوكن عشان الداشبورد يستخدمه في كل طلب بعد كده
      localStorage.setItem("adminToken", data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("تعذّر الاتصال بالسيرفر، تأكد إنه شغال");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0F1B33] flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8">
        <div className="w-16 h-16 rounded-2xl bg-[#1A2744] flex items-center justify-center mx-auto mb-5">
          <ShieldCheck className="text-yellow-500" size={30} />
        </div>

        <h1 className="text-xl font-extrabold text-[#1A2744] text-center mb-2">
          دخول الإدارة
        </h1>
        <p className="text-gray-400 text-sm text-center mb-8">
          الصفحة دي للأدمن بس — اكتب الكود السري اللي معاك
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-3 bg-gray-100 rounded-2xl px-4 py-3.5 mb-4">
            <Lock size={18} className="text-gray-400" />
            <input
              type="password"
              placeholder="الكود السري"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="bg-transparent outline-none flex-1 text-sm"
              autoFocus
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:opacity-60 text-[#1A2744] font-bold py-3.5 rounded-full shadow-lg transition"
          >
            {loading ? "بيتحقق..." : "دخول"}
          </button>
        </form>
      </div>
    </div>
  );
}
