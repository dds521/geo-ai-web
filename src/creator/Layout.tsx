import { Outlet, NavLink, useNavigate } from "react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  PenSquare,
  BookOpen,
  BarChart2,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const navItems = [
  { path: "/", label: "首页", icon: LayoutDashboard, end: true },
  { path: "/create", label: "创作发布", icon: PenSquare, end: false },
  { path: "/posts", label: "作品管理", icon: BookOpen, end: false },
  { path: "/analytics", label: "数据分析", icon: BarChart2, end: false },
];

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen" style={{ background: "#f5f5f5" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: 240, background: "#fff", borderRight: "1px solid #f0f0f0", boxShadow: "2px 0 8px rgba(0,0,0,0.04)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 py-5" style={{ borderBottom: "1px solid #f0f0f0" }}>
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: 36, height: 36, background: "linear-gradient(135deg, #FF2442, #FF6D85)" }}
          >
            <Sparkles size={18} color="#fff" />
          </div>
          <div>
            <div style={{ color: "#FF2442", letterSpacing: "-0.5px" }} className="flex items-center gap-1">
              <span>薯</span>
              <span>创</span>
              <span>作</span>
              <span>台</span>
            </div>
            <div style={{ color: "#999", fontSize: 11 }}>Creator Studio</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map(({ path, label, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "hover:bg-gray-50"
                }`
              }
              style={({ isActive }) =>
                isActive
                  ? { background: "linear-gradient(135deg, #FF2442, #FF6D85)", color: "#fff", boxShadow: "0 4px 12px rgba(255,36,66,0.25)" }
                  : { color: "#555" }
              }
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User info */}
        <div className="p-4" style={{ borderTop: "1px solid #f0f0f0" }}>
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl" style={{ background: "#fafafa" }}>
            <img
              src="https://images.unsplash.com/photo-1557353425-09253747c2bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80"
              alt="avatar"
              className="rounded-full object-cover"
              style={{ width: 36, height: 36 }}
            />
            <div className="flex-1 min-w-0">
              <div style={{ color: "#1a1a1a", fontSize: 13 }} className="truncate">创作者小薯</div>
              <div style={{ color: "#999", fontSize: 11 }}>高级创作者</div>
            </div>
            <button
              onClick={() => {}}
              className="p-1 rounded-lg transition-colors hover:bg-gray-200"
              title="退出"
            >
              <LogOut size={14} style={{ color: "#999" }} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{ background: "#fff", borderBottom: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
        >
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={() => navigate("/create")}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-white transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: "linear-gradient(135deg, #FF2442, #FF6D85)", boxShadow: "0 4px 12px rgba(255,36,66,0.3)", fontSize: 14 }}
            >
              <PenSquare size={15} />
              <span>创作发布</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
