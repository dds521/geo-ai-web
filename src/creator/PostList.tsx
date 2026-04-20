import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Heart,
  Eye,
  MessageCircle,
  Star,
  Edit3,
  Trash2,
  PenSquare,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  MoreHorizontal,
  TrendingUp,
  Video,
  Image as ImageIcon,
} from "lucide-react";

const allPosts = [
  {
    id: "1",
    title: "秋日午后，一杯咖啡的治愈时光☕",
    cover: "https://images.unsplash.com/photo-1543256840-0709ad5d3726?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 2341,
    views: 15240,
    comments: 187,
    collects: 892,
    status: "published" as const,
    type: "image" as const,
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
    status: "published" as const,
    type: "image" as const,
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
    status: "published" as const,
    type: "image" as const,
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
    status: "published" as const,
    type: "video" as const,
    createdAt: "2024-01-08",
    tags: ["旅行", "云南", "风景"],
  },
  {
    id: "5",
    title: "极简主义生活美学 | flat lay拍摄技巧",
    cover: "https://images.unsplash.com/photo-1618312221696-acd2532a87fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 0,
    views: 0,
    comments: 0,
    collects: 0,
    status: "draft" as const,
    type: "image" as const,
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
    status: "published" as const,
    type: "image" as const,
    createdAt: "2024-01-03",
    tags: ["烘焙", "美食", "教程"],
  },
  {
    id: "7",
    title: "冬日限定穿搭💕粉色系温柔风格",
    cover: "https://images.unsplash.com/photo-1651742532474-ea4401a34a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 1820,
    views: 12600,
    comments: 134,
    collects: 678,
    status: "published" as const,
    type: "image" as const,
    createdAt: "2024-01-01",
    tags: ["穿搭", "冬日", "粉色系"],
  },
  {
    id: "8",
    title: "2024年度总结 | 我的成长与变化",
    cover: "https://images.unsplash.com/photo-1618312221696-acd2532a87fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    likes: 0,
    views: 0,
    comments: 0,
    collects: 0,
    status: "draft" as const,
    type: "image" as const,
    createdAt: "2023-12-31",
    tags: ["年度总结", "成长", "2024"],
  },
];

function formatNumber(n: number) {
  if (n >= 10000) return (n / 10000).toFixed(1) + "w";
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return n.toString();
}

type FilterStatus = "all" | "published" | "draft";
type SortKey = "date" | "likes" | "views";

export function PostList() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState(allPosts);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = posts
    .filter((p) => {
      if (filterStatus !== "all" && p.status !== filterStatus) return false;
      if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortKey === "date") return b.createdAt.localeCompare(a.createdAt);
      if (sortKey === "likes") return b.likes - a.likes;
      if (sortKey === "views") return b.views - a.views;
      return 0;
    });

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setTimeout(() => {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      setDeletingId(null);
      setOpenMenuId(null);
    }, 600);
  };

  const publishedCount = posts.filter((p) => p.status === "published").length;
  const draftCount = posts.filter((p) => p.status === "draft").length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div style={{ color: "#1a1a1a", fontSize: 20 }}>📋 作品管理</div>
          <div style={{ color: "#999", fontSize: 13, marginTop: 2 }}>
            共 {posts.length} 篇作品 · {publishedCount} 已发布 · {draftCount} 草稿
          </div>
        </div>
        <button
          onClick={() => navigate("/create")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white transition-all hover:opacity-90 active:scale-95"
          style={{ background: "linear-gradient(135deg, #FF2442, #FF6D85)", fontSize: 14, boxShadow: "0 4px 12px rgba(255,36,66,0.3)" }}
        >
          <PenSquare size={15} />
          新建作品
        </button>
      </div>

      {/* Filters bar */}
      <div
        className="rounded-2xl p-4 flex flex-wrap items-center gap-3"
        style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
      >
        {/* Status filter */}
        <div className="flex rounded-xl overflow-hidden" style={{ background: "#f5f5f5" }}>
          {(["all", "published", "draft"] as FilterStatus[]).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className="px-4 py-2 rounded-xl transition-all text-sm"
              style={{
                background: filterStatus === s ? "#FF2442" : "transparent",
                color: filterStatus === s ? "#fff" : "#666",
                fontSize: 13,
              }}
            >
              {s === "all" ? "全部" : s === "published" ? "已发布" : "草稿"}
              {s === "all" && ` (${posts.length})`}
              {s === "published" && ` (${publishedCount})`}
              {s === "draft" && ` (${draftCount})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 flex-1 min-w-40" style={{ background: "#f5f5f5" }}>
          <Search size={14} style={{ color: "#ccc" }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索作品标题..."
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: "#1a1a1a" }}
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <Filter size={14} style={{ color: "#999" }} />
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="rounded-xl px-3 py-2 outline-none"
            style={{ background: "#f5f5f5", fontSize: 13, color: "#555", border: "none", cursor: "pointer" }}
          >
            <option value="date">最新发布</option>
            <option value="likes">获赞最多</option>
            <option value="views">浏览最多</option>
          </select>
        </div>

        {/* View mode */}
        <div className="flex rounded-xl overflow-hidden" style={{ background: "#f5f5f5" }}>
          <button
            onClick={() => setViewMode("grid")}
            className="px-3 py-2 rounded-xl transition-all"
            style={{ background: viewMode === "grid" ? "#fff" : "transparent", boxShadow: viewMode === "grid" ? "0 1px 4px rgba(0,0,0,0.1)" : "none" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="0" y="0" width="6" height="6" rx="1.5" fill={viewMode === "grid" ? "#FF2442" : "#999"} />
              <rect x="8" y="0" width="6" height="6" rx="1.5" fill={viewMode === "grid" ? "#FF2442" : "#999"} />
              <rect x="0" y="8" width="6" height="6" rx="1.5" fill={viewMode === "grid" ? "#FF2442" : "#999"} />
              <rect x="8" y="8" width="6" height="6" rx="1.5" fill={viewMode === "grid" ? "#FF2442" : "#999"} />
            </svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className="px-3 py-2 rounded-xl transition-all"
            style={{ background: viewMode === "list" ? "#fff" : "transparent", boxShadow: viewMode === "list" ? "0 1px 4px rgba(0,0,0,0.1)" : "none" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="0" y="1" width="14" height="2.5" rx="1.25" fill={viewMode === "list" ? "#FF2442" : "#999"} />
              <rect x="0" y="5.75" width="14" height="2.5" rx="1.25" fill={viewMode === "list" ? "#FF2442" : "#999"} />
              <rect x="0" y="10.5" width="14" height="2.5" rx="1.25" fill={viewMode === "list" ? "#FF2442" : "#999"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 rounded-2xl" style={{ background: "#fff" }}>
          <div style={{ fontSize: 48 }}>📭</div>
          <div style={{ color: "#999", fontSize: 15 }}>暂无作品</div>
          <button
            onClick={() => navigate("/create")}
            className="px-5 py-2 rounded-xl text-white"
            style={{ background: "#FF2442", fontSize: 14 }}
          >
            开始创作
          </button>
        </div>
      )}

      {/* Grid view */}
      {viewMode === "grid" && filtered.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((post) => (
            <div
              key={post.id}
              className={`rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1 ${deletingId === post.id ? "opacity-0 scale-95" : "opacity-100"}`}
              style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
            >
              <div className="relative overflow-hidden" style={{ paddingTop: "133%" }}>
                <img
                  src={post.cover}
                  alt={post.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2"
                  style={{ background: "rgba(0,0,0,0.5)" }}
                >
                  <button
                    onClick={() => navigate(`/edit/${post.id}`)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full text-white transition-all hover:bg-white/20"
                    style={{ background: "rgba(255,255,255,0.2)", fontSize: 12 }}
                  >
                    <Edit3 size={12} />
                    编辑
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full text-white transition-all hover:bg-red-500/80"
                    style={{ background: "rgba(255,36,66,0.7)", fontSize: 12 }}
                  >
                    <Trash2 size={12} />
                    删除
                  </button>
                </div>
                {/* Status */}
                <div
                  className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{
                    fontSize: 10,
                    background: post.status === "published" ? "rgba(7,193,96,0.9)" : "rgba(255,149,0,0.9)",
                    color: "#fff",
                  }}
                >
                  {post.status === "published" ? <CheckCircle2 size={9} /> : <Clock size={9} />}
                  {post.status === "published" ? "已发布" : "草稿"}
                </div>
                {/* Type */}
                {post.type === "video" && (
                  <div
                    className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full"
                    style={{ fontSize: 10, background: "rgba(0,0,0,0.6)", color: "#fff" }}
                  >
                    <Video size={9} />
                    视频
                  </div>
                )}
              </div>
              <div className="p-3">
                <div style={{ color: "#333", fontSize: 12, lineHeight: 1.5 }} className="line-clamp-2 mb-2">
                  {post.title}
                </div>
                <div className="flex items-center justify-between" style={{ color: "#999", fontSize: 11 }}>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-0.5">
                      <Heart size={10} style={{ color: "#FF2442" }} /> {formatNumber(post.likes)}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Eye size={10} /> {formatNumber(post.views)}
                    </span>
                  </div>
                  <span>{post.createdAt.slice(5)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List view */}
      {viewMode === "list" && filtered.length > 0 && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          {/* Table header */}
          <div
            className="grid px-5 py-3"
            style={{
              gridTemplateColumns: "2.5fr 80px 1fr 1fr 1fr 1fr 100px",
              borderBottom: "1px solid #f0f0f0",
              color: "#999",
              fontSize: 12,
            }}
          >
            <div>作品信息</div>
            <div className="text-center">类型</div>
            <div className="text-right">获赞</div>
            <div className="text-right">浏览</div>
            <div className="text-right">收藏</div>
            <div className="text-right">评论</div>
            <div className="text-right">操作</div>
          </div>

          {filtered.map((post, idx) => (
            <div
              key={post.id}
              className={`grid items-center px-5 py-4 transition-all ${deletingId === post.id ? "opacity-0" : "opacity-100"} hover:bg-gray-50`}
              style={{
                gridTemplateColumns: "2.5fr 80px 1fr 1fr 1fr 1fr 100px",
                borderBottom: idx < filtered.length - 1 ? "1px solid #f8f8f8" : "none",
              }}
            >
              {/* Info */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 56, height: 56 }}>
                  <img src={post.cover} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <div style={{ color: "#1a1a1a", fontSize: 14 }} className="truncate pr-4">{post.title}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div
                      className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                      style={{
                        fontSize: 10,
                        background: post.status === "published" ? "#E8F9EF" : "#FFF6E8",
                        color: post.status === "published" ? "#07C160" : "#FF9500",
                      }}
                    >
                      {post.status === "published" ? <CheckCircle2 size={9} /> : <Clock size={9} />}
                      {post.status === "published" ? "已发布" : "草稿"}
                    </div>
                    <span style={{ color: "#ccc", fontSize: 11 }}>{post.createdAt}</span>
                  </div>
                </div>
              </div>

              {/* Type */}
              <div className="flex justify-center">
                <div
                  className="flex items-center gap-1 px-2 py-1 rounded-lg"
                  style={{ background: "#f5f5f5", color: "#666", fontSize: 11 }}
                >
                  {post.type === "video" ? <Video size={11} /> : <ImageIcon size={11} />}
                  {post.type === "video" ? "视频" : "图文"}
                </div>
              </div>

              {/* Stats */}
              <div className="text-right">
                <div className="flex items-center justify-end gap-1" style={{ color: "#FF2442", fontSize: 13 }}>
                  <Heart size={12} />
                  {formatNumber(post.likes)}
                </div>
              </div>
              <div className="text-right" style={{ color: "#666", fontSize: 13 }}>
                <div className="flex items-center justify-end gap-1">
                  <Eye size={12} />
                  {formatNumber(post.views)}
                </div>
              </div>
              <div className="text-right" style={{ color: "#FF9500", fontSize: 13 }}>
                <div className="flex items-center justify-end gap-1">
                  <Star size={12} />
                  {formatNumber(post.collects)}
                </div>
              </div>
              <div className="text-right" style={{ color: "#4F7FFF", fontSize: 13 }}>
                <div className="flex items-center justify-end gap-1">
                  <MessageCircle size={12} />
                  {formatNumber(post.comments)}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => navigate(`/edit/${post.id}`)}
                  className="p-2 rounded-lg transition-colors hover:bg-blue-50"
                  title="编辑"
                >
                  <Edit3 size={15} style={{ color: "#4F7FFF" }} />
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="p-2 rounded-lg transition-colors hover:bg-red-50"
                  title="删除"
                >
                  <Trash2 size={15} style={{ color: "#FF2442" }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
