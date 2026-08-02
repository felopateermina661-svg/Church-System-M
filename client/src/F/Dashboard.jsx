import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Plus, Trash2, Newspaper } from "lucide-react";

const API_URL = "http://localhost:5000/api";
const LOGIN_PATH = "/church-portal-7k2x9"; // نفس رابط صفحة الدخول المخفية

export default function Dashboard() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  const [news, setNews] = useState([]);
  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem("adminToken");

  // أول حاجة: نتأكد إن التوكن لسه صالح قبل ما نعرض أي حاجة من الداشبورد
  useEffect(() => {
    async function verifyToken() {
      if (!token) {
        navigate(LOGIN_PATH);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/verify`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          localStorage.removeItem("adminToken");
          navigate(LOGIN_PATH);
          return;
        }

        setAuthorized(true);
        loadNews();
      } catch (err) {
        navigate(LOGIN_PATH);
      } finally {
        setChecking(false);
      }
    }

    verifyToken();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadNews = async () => {
    try {
      const res = await fetch(`${API_URL}/news`);
      const data = await res.json();
      setNews(data);
    } catch (err) {
      console.error("تعذّر تحميل الأخبار:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!title.trim() || !des.trim() || !date) {
      setMessage("لازم تملأ العنوان والوصف والتاريخ كلهم");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`${API_URL}/news`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, des, date }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "حصل خطأ وإحنا بنضيف الخبر");
        setSaving(false);
        return;
      }

      // مسح خانات الفورم بعد الإضافة بنجاح
      setTitle("");
      setDes("");
      setDate("");
      setMessage("✅ تم إضافة الخبر بنجاح");
      loadNews();
    } catch (err) {
      setMessage("تعذّر الاتصال بالسيرفر");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("متأكد إنك عايز تحذف الخبر ده؟")) return;

    try {
      await fetch(`${API_URL}/news/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      loadNews();
    } catch (err) {
      console.error("تعذّر حذف الخبر:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-400">بيتحقق من الجلسة...</p>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-extrabold text-[#1A2744]">
            لوحة تحكم الأدمن
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500 font-bold text-sm"
          >
            <LogOut size={16} />
            خروج
          </button>
        </div>

        {/* فورم إضافة خبر */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-2 mb-5">
            <Plus className="text-yellow-500" size={20} />
            <h2 className="font-bold text-[#1A2744]">إضافة خبر جديد</h2>
          </div>

          <form onSubmit={handleAdd} className="space-y-3">
            <input
              placeholder="عنوان الخبر"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <textarea
              placeholder="وصف الخبر"
              value={des}
              onChange={(e) => setDes(e.target.value)}
              rows={3}
              className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-500 resize-none"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-gray-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-500"
            />

            {message && (
              <p className="text-sm font-bold text-center text-[#1A2744]">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:opacity-60 text-[#1A2744] font-bold py-3 rounded-xl transition"
            >
              {saving ? "بيضيف..." : "إضافة الخبر"}
            </button>
          </form>
        </div>

        {/* قايمة الأخبار الحالية */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-5">
            <Newspaper className="text-yellow-500" size={20} />
            <h2 className="font-bold text-[#1A2744]">الأخبار الحالية</h2>
          </div>

          {news.length === 0 && (
            <p className="text-gray-400 text-sm text-center py-6">
              مفيش أخبار مضافة لسه
            </p>
          )}

          <div className="space-y-3">
            {news.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3"
              >
                <div>
                  <p className="font-bold text-[#1A2744] text-sm">
                    {item.title}
                  </p>
                  <p className="text-gray-400 text-xs">{item.date}</p>
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
