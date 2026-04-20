import { useNavigate } from "react-router";
import { Heart, Eye, MessageCircle, Star, TrendingUp, Users, PenSquare, ArrowUpRight, Flame } from "lucide-react";

const mockPosts = [
  {
    id: "1",
    title: "秋日午后，一杯咖啡的治愈时光☕",
    cover: "https://images.unsplash.com/photo-1543256840-0709ad5d3726?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 2341,
    views: 15240,
    comments: 187,
    collects: 892,
    status: "published",
    type: "image",
    createdAt: "2024-01-15",
    tags: ["咖啡", "生活方式", "治愈系"],
  },
  {
    id: "2",
    title: "今冬必入！超绝穿搭分享🍂秋冬风格指南",
    cover: "https://images.unsplash.com/photo-1651742532474-ea4401a34a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 5632,
    views: 38900,
    comments: 423,
    collects: 2104,
    status: "published",
    type: "image",
    createdAt: "2024-01-12",
    tags: ["穿搭", "时尚", "秋冬"],
  },
  {
    id: "3",
    title: "护肤新品测评！这款精华真的绝了✨",
    cover: "https://images.unsplash.com/photo-1609097164673-7cfafb51b926?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 3210,
    views: 22100,
    comments: 289,
    collects: 1456,
    status: "published",
    type: "image",
    createdAt: "2024-01-10",
    tags: ["护肤", "美妆", "测评"],
  },
  {
    id: "4",
    title: "云南旅行vlog 最美的风景都在路上🏔️",
    cover: "https://images.unsplash.com/photo-1732383968793-5ae0bca0d79b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 8921,
    views: 67300,
    comments: 756,
    collects: 3234,
    status: "published",
    type: "video",
    createdAt: "2024-01-08",
    tags: ["旅行", "云南", "风景"],
  },
  {
    id: "5",
    title: "极简主义生活美学 | flat lay拍摄技巧",
    cover: "https://images.unsplash.com/photo-1618312221696-acd2532a87fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 1203,
    views: 8940,
    comments: 96,
    collects: 567,
    status: "draft",
    type: "image",
    createdAt: "2024-01-05",
    tags: ["极简", "美学", "摄影"],
  },
  {
    id: "6",
    title: "新手烘焙入门！超简单戚风蛋糕食谱🎂",
    cover: "https://images.unsplash.com/photo-1543256840-0709ad5d3726?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 4512,
    views: 31200,
    comments: 378,
    collects: 2891,
    status: "published",
    type: "image",
    createdAt: "2024-01-03",
    tags: ["烘焙", "美食", "教程"],
  },
];

const stats = [
  { label: "总作品数", value: "12", sub: "+2 本月", icon: BookIcon, color: "#4F7FFF", bg: "#EEF3FF" },
  { label: "总获赞", value: "45.6K", sub: "+2.1K 本周", icon: Heart, color: "#FF2442", bg: "#FFF0F2" },
  { label: "总浏览量", value: "238K", sub: "+18K 本周", icon: Eye, color: "#FF9500", bg: "#FFF6E8" },
  { label: "粉丝数", value: "8,342", sub: "+234 本周", icon: Users, color: "#07C160", bg: "#E8F9EF" },
];

function BookIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function formatNumber(n: number) {
  if (n >= 10000) return (n / 10000).toFixed(1) + "w";
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return n.toString();
}

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div
        className="rounded-2xl p-6 flex items-center justify-between overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #FF2442 0%, #FF6D85 50%, #FFB3BF 100%)", minHeight: 120 }}
      >
        <div className="relative z-10">
          <div style={{ color: "#fff", fontSize: 22, marginBottom: 6 }}>
            👋 你好，创作者小薯！
          </div>
          <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 14 }}>
            继续创作，让更多人看到你的精彩内容 ✨
          </div>
          <button
            onClick={() => navigate("/create")}
            className="mt-4 flex items-center gap-2 px-5 py-2 rounded-xl transition-all hover:opacity-90 active:scale-95"
            style={{ background: "#fff", color: "#FF2442", fontSize: 14, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}
          >
            <PenSquare size={15} />
            <span>立即创作</span>
          </button>
        </div>
        <div
          className="absolute right-0 top-0 h-full opacity-10"
          style={{ width: 200, background: "radial-gradient(circle, #fff 0%, transparent 70%)", right: -40, top: -40, width: 200, height: 200, borderRadius: "50%" }}
        />
        <div className="absolute opacity-5" style={{ right: 80, bottom: -30, width: 150, height: 150, borderRadius: "50%", background: "#fff" }} />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="rounded-2xl p-5 flex items-center gap-4"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <div
              className="flex items-center justify-center rounded-xl flex-shrink-0"
              style={{ width: 48, height: 48, background: bg, color }}
            >
              <Icon size={22} />
            </div>
            <div>
              <div style={{ color: "#1a1a1a", fontSize: 22 }}>{value}</div>
              <div style={{ color: "#999", fontSize: 12 }}>{label}</div>
              <div className="flex items-center gap-1 mt-1" style={{ color: "#07C160", fontSize: 11 }}>
                <TrendingUp size={10} />
                {sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent posts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2" style={{ color: "#1a1a1a", fontSize: 16 }}>
            <Flame size={18} style={{ color: "#FF2442" }} />
            近期作品
          </div>
          <button
            onClick={() => navigate("/posts")}
            className="flex items-center gap-1 transition-colors hover:opacity-70"
            style={{ color: "#FF2442", fontSize: 13 }}
          >
            查看全部
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4">
          {mockPosts.map((post) => (
            <PostCard key={post.id} post={post} onEdit={() => navigate(`/edit/${post.id}`)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PostCard({ post, onEdit }: { post: typeof mockPosts[0]; onEdit: () => void }) {
  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-1"
      style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
      onClick={onEdit}
    >
      <div className="relative overflow-hidden" style={{ paddingTop: "133%" }}>
        <img
          src={post.cover}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }}>
          <div className="p-3 w-full">
            <div style={{ color: "#fff", fontSize: 12 }} className="line-clamp-2">{post.title}</div>
          </div>
        </div>
        {/* Status badge */}
        <div
          className="absolute top-2 right-2 px-2 py-0.5 rounded-full"
          style={{
            fontSize: 10,
            background: post.status === "published" ? "rgba(7,193,96,0.9)" : "rgba(255,149,0,0.9)",
            color: "#fff"
          }}
        >
          {post.status === "published" ? "已发布" : "草稿"}
        </div>
        {/* Video badge */}
        {post.type === "video" && (
          <div
            className="absolute top-2 left-2 px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{ fontSize: 10, background: "rgba(0,0,0,0.6)", color: "#fff" }}
          >
            ▶ 视频
          </div>
        )}
      </div>
      <div className="px-3 py-2">
        <div style={{ color: "#666", fontSize: 11 }} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-0.5">
              <Heart size={10} style={{ color: "#FF2442" }} /> {formatNumber(post.likes)}
            </span>
            <span className="flex items-center gap-0.5">
              <Star size={10} style={{ color: "#FF9500" }} /> {formatNumber(post.collects)}
            </span>
          </div>
          <span style={{ color: "#ccc" }}>{post.createdAt.slice(5)}</span>
        </div>
      </div>
    </div>
  );
}
