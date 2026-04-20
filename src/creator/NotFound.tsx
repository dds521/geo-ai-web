import { useNavigate } from "react-router";

export function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div style={{ fontSize: 64 }}>🔍</div>
      <div style={{ color: "#1a1a1a", fontSize: 24 }}>页面不存在</div>
      <div style={{ color: "#999", fontSize: 14 }}>你访问的页面可能已被移除或不存在</div>
      <button
        onClick={() => navigate("/")}
        className="mt-2 px-6 py-2.5 rounded-xl text-white"
        style={{ background: "linear-gradient(135deg, #FF2442, #FF6D85)", fontSize: 14 }}
      >
        返回首页
      </button>
    </div>
  );
}
