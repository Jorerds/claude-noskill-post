import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import useAuthStore from "../store/authStore";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("Attempting login with:", formData);
      await login(formData.email, formData.password);
      navigate("/");
    } catch (err) {
      setError("登录失败，请检查邮箱和密码");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-12 bg-gray-100">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <LogIn className="w-12 h-12 mx-auto text-blue-500" />
          <h1 className="mt-4 text-2xl font-bold text-gray-900">登录论坛</h1>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 text-sm text-red-600 rounded-lg bg-red-50">
                {error}
              </div>
            )}

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                邮箱
              </label>
              <input
                type="email"
                required
                className="input-field"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                密码
              </label>
              <input
                type="password"
                required
                className="input-field"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 btn-primary"
            >
              {loading ? "登录中..." : "登录"}
            </button>
          </form>

          <div className="mt-6 text-sm text-center text-gray-600">
            还没有账号？{" "}
            <Link to="/register" className="text-blue-500 hover:text-blue-600">
              立即注册
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
