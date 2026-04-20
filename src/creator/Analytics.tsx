import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { TrendingUp, Heart, Eye, Star, Users, MessageCircle, ArrowUp, ArrowDown } from "lucide-react";

const weeklyData = [
  { day: "周一", views: 1200, likes: 89, collects: 45 },
  { day: "周二", views: 1800, likes: 134, collects: 67 },
  { day: "周三", views: 1400, likes: 98, collects: 52 },
  { day: "周四", views: 2600, likes: 187, collects: 89 },
  { day: "周五", views: 3100, likes: 224, collects: 108 },
  { day: "周六", views: 4200, likes: 312, collects: 156 },
  { day: "周日", views: 3800, likes: 276, collects: 134 },
];

const monthlyData = [
  { week: "第1周", views: 8200, likes: 612, collects: 305 },
  { week: "第2周", views: 11800, likes: 887, collects: 442 },
  { week: "第3周", views: 9400, likes: 704, collects: 351 },
  { week: "第4周", views: 15600, likes: 1168, collects: 582 },
];

const contentTypePie = [
  { name: "图文笔记", value: 8, color: "#FF2442" },
  { name: "视频", value: 2, color: "#4F7FFF" },
  { name: "草稿", value: 2, color: "#FF9500" },
];

const topPosts = [
  { title: "云南旅行vlog 最美的风景都在路上🏔️", views: 67300, likes: 8921, growth: 12.4 },
  { title: "今冬必入！超绝穿搭分享🍂秋冬风格指南", views: 38900, likes: 5632, growth: 8.7 },
  { title: "新手烘焙入门！超简单戚风蛋糕食谱🎂", views: 31200, likes: 4512, growth: 5.2 },
  { title: "护肤新品测评！这款精华真的绝了✨", views: 22100, likes: 3210, growth: -2.1 },
  { title: "秋日午后，一杯咖啡的治愈时光☕", views: 15240, likes: 2341, growth: 3.8 },
];

const audienceData = [
  { age: "18-24", percent: 38, color: "#FF2442" },
  { age: "25-30", percent: 32, color: "#FF6D85" },
  { age: "31-35", percent: 18, color: "#FFB3BF" },
  { age: "36+", percent: 12, color: "#FFE0E5" },
];

function formatNumber(n: number) {
  if (n >= 10000) return (n / 10000).toFixed(1) + "w";
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return n.toString();
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl p-3" style={{ background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", border: "1px solid #f0f0f0" }}>
        <div style={{ color: "#666", fontSize: 12, marginBottom: 6 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2" style={{ fontSize: 13 }}>
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span style={{ color: "#666" }}>{p.name}:</span>
            <span style={{ color: "#1a1a1a" }}>{formatNumber(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function Analytics() {
  const [period, setPeriod] = useState<"week" | "month">("week");
  const data = period === "week" ? weeklyData : monthlyData;
  const xKey = period === "week" ? "day" : "week";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div style={{ color: "#1a1a1a", fontSize: 20 }}>📊 数据分析</div>
          <div style={{ color: "#999", fontSize: 13, marginTop: 2 }}>了解你的内容表现与粉丝画像</div>
        </div>
        <div className="flex rounded-xl overflow-hidden" style={{ background: "#f5f5f5" }}>
          {(["week", "month"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="px-5 py-2 rounded-xl transition-all"
              style={{
                background: period === p ? "#FF2442" : "transparent",
                color: period === p ? "#fff" : "#666",
                fontSize: 13,
              }}
            >
              {p === "week" ? "近7天" : "近30天"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "总浏览量", value: "238K", change: "+18.2%", up: true, icon: Eye, color: "#FF9500", bg: "#FFF6E8" },
          { label: "总获赞", value: "25.8K", change: "+12.5%", up: true, icon: Heart, color: "#FF2442", bg: "#FFF0F2" },
          { label: "总收藏", value: "11.0K", change: "+9.1%", up: true, icon: Star, color: "#4F7FFF", bg: "#EEF3FF" },
          { label: "新增粉丝", value: "+234", change: "-3.2%", up: false, icon: Users, color: "#07C160", bg: "#E8F9EF" },
        ].map(({ label, value, change, up, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="rounded-2xl p-5"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: bg, color }}>
                <Icon size={18} />
              </div>
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-lg"
                style={{ background: up ? "#E8F9EF" : "#FFF0F2", color: up ? "#07C160" : "#FF2442", fontSize: 11 }}
              >
                {up ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                {change}
              </div>
            </div>
            <div style={{ color: "#1a1a1a", fontSize: 24 }}>{value}</div>
            <div style={{ color: "#999", fontSize: 12, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Main charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Trend chart */}
        <div
          className="lg:col-span-2 rounded-2xl p-5"
          style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          <div className="flex items-center justify-between mb-5">
            <div style={{ color: "#1a1a1a", fontSize: 15 }}>内容互动趋势</div>
            <div className="flex items-center gap-4" style={{ fontSize: 12 }}>
              {[
                { key: "views", color: "#FF9500", label: "浏览" },
                { key: "likes", color: "#FF2442", label: "获赞" },
                { key: "collects", color: "#4F7FFF", label: "收藏" },
              ].map((item) => (
                <div key={item.key} className="flex items-center gap-1" style={{ color: "#999" }}>
                  <div className="w-3 h-1 rounded-full" style={{ background: item.color }} />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="views-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9500" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#FF9500" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="likes-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF2442" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#FF2442" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="collects-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F7FFF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4F7FFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
              <XAxis dataKey={xKey} tick={{ fill: "#ccc", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#ccc", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={formatNumber} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="views" name="浏览" stroke="#FF9500" strokeWidth={2} fill="url(#views-grad)" dot={false} />
              <Area type="monotone" dataKey="likes" name="获赞" stroke="#FF2442" strokeWidth={2} fill="url(#likes-grad)" dot={false} />
              <Area type="monotone" dataKey="collects" name="收藏" stroke="#4F7FFF" strokeWidth={2} fill="url(#collects-grad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Content type pie */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          <div style={{ color: "#1a1a1a", fontSize: 15, marginBottom: 16 }}>内容类型分布</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={contentTypePie}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {contentTypePie.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => [`${val} 篇`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {contentTypePie.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span style={{ color: "#666", fontSize: 13 }}>{item.name}</span>
                </div>
                <span style={{ color: "#1a1a1a", fontSize: 13 }}>{item.value} 篇</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top posts */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          <div style={{ color: "#1a1a1a", fontSize: 15, marginBottom: 16 }}>🏆 热门作品</div>
          <div className="space-y-4">
            {topPosts.map((post, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center rounded-lg flex-shrink-0"
                  style={{
                    width: 28,
                    height: 28,
                    background: idx < 3 ? ["#FFF0F2", "#FFF6E8", "#EEF3FF"][idx] : "#f5f5f5",
                    color: idx < 3 ? ["#FF2442", "#FF9500", "#4F7FFF"][idx] : "#999",
                    fontSize: 14,
                  }}
                >
                  {idx < 3 ? ["🥇", "🥈", "🥉"][idx] : `${idx + 1}`}
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ color: "#333", fontSize: 13 }} className="truncate">{post.title}</div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span style={{ color: "#ccc", fontSize: 11 }}>
                      <Eye size={10} className="inline mr-0.5" />{formatNumber(post.views)}
                    </span>
                    <span style={{ color: "#ccc", fontSize: 11 }}>
                      <Heart size={10} className="inline mr-0.5" style={{ color: "#FF2442" }} />{formatNumber(post.likes)}
                    </span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-0.5 flex-shrink-0"
                  style={{ color: post.growth >= 0 ? "#07C160" : "#FF2442", fontSize: 12 }}
                >
                  {post.growth >= 0 ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                  {Math.abs(post.growth)}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audience */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          <div style={{ color: "#1a1a1a", fontSize: 15, marginBottom: 16 }}>👥 粉丝画像</div>

          <div style={{ color: "#999", fontSize: 12, marginBottom: 10 }}>年龄分布</div>
          <div className="space-y-3 mb-5">
            {audienceData.map((item) => (
              <div key={item.age}>
                <div className="flex items-center justify-between mb-1.5">
                  <span style={{ color: "#555", fontSize: 13 }}>{item.age}岁</span>
                  <span style={{ color: "#1a1a1a", fontSize: 13 }}>{item.percent}%</span>
                </div>
                <div className="w-full rounded-full overflow-hidden" style={{ height: 8, background: "#f5f5f5" }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${item.percent}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid #f5f5f5", paddingTop: 16 }}>
            <div style={{ color: "#999", fontSize: 12, marginBottom: 12 }}>性别分布</div>
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span style={{ color: "#555", fontSize: 13 }}>👩 女性</span>
                  <span style={{ color: "#FF2442", fontSize: 13 }}>78%</span>
                </div>
                <div className="w-full rounded-full overflow-hidden" style={{ height: 8, background: "#f5f5f5" }}>
                  <div className="h-full rounded-full" style={{ width: "78%", background: "#FF2442" }} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span style={{ color: "#555", fontSize: 13 }}>👨 男性</span>
                  <span style={{ color: "#4F7FFF", fontSize: 13 }}>22%</span>
                </div>
                <div className="w-full rounded-full overflow-hidden" style={{ height: 8, background: "#f5f5f5" }}>
                  <div className="h-full rounded-full" style={{ width: "22%", background: "#4F7FFF" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
