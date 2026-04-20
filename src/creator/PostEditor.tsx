import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Upload,
  X,
  Plus,
  MapPin,
  Globe,
  Lock,
  Users,
  Image as ImageIcon,
  Video,
  Hash,
  CheckCircle2,
  ChevronDown,
  Eye,
  Clock,
  Loader2,
  Smile,
  AlignLeft,
  Bold,
} from "lucide-react";
import { PhonePreview } from "./PhonePreview";

const MAX_TITLE = 20;
const MAX_CONTENT = 1000;
const MAX_IMAGES = 9;

const emojis = ["😊","✨","🎉","❤️","🔥","💕","🌸","🍀","🎵","💯","👏","🌈","🦋","🌺","💫","🎀","🥰","😍","🙌","💪"];

const locationSuggestions = [
  "北京市", "上海市", "广州市", "深圳市", "杭州市", "成都市",
  "武汉市", "南京市", "重庆市", "西安市", "厦门市", "苏州市"
];

const topicSuggestions = [
  "日常生活", "美食探店", "穿搭分享", "护肤美妆", "旅行攻略",
  "健身运动", "读书笔记", "电影推荐", "音乐分享", "摄影技巧",
  "减肥打卡", "素食主义", "极简生活", "好物分享", "职场干货"
];

type Visibility = "public" | "friends" | "private";

export function PostEditor() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [location, setLocation] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("public");
  const [mediaTab, setMediaTab] = useState<"image" | "video">("image");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showLocationSug, setShowLocationSug] = useState(false);
  const [showTopicSug, setShowTopicSug] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [published, setPublished] = useState(false);
  const [savedDraft, setSavedDraft] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  // Load mock data for edit mode
  useEffect(() => {
    if (isEdit && id) {
      setTitle("秋日午后，一杯咖啡的治愈时光☕");
      setContent("下午3点，窗外阳光正好，泡一杯手冲咖啡，听着轻音乐，这大概是秋天最治愈的时刻了。\n\n今天用的是埃塞俄比亚耶加雪菲，花香明显，酸甜平衡，非常适合下午喝。研磨度调到中细，水温控制在88度左右，注水时缓缓绕圈，静静等待咖啡的绽放。");
      setTags(["咖啡", "下午茶", "生活方式", "治愈系"]);
      setLocation("北京市");
      setImages([
        "https://images.unsplash.com/photo-1543256840-0709ad5d3726?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
      ]);
    }
  }, [isEdit, id]);

  const handleFileRead = (files: FileList | null) => {
    if (!files) return;
    const remaining = MAX_IMAGES - images.length;
    const toProcess = Array.from(files).slice(0, remaining);
    toProcess.forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          setImages((prev) => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleVideoRead = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const files = e.dataTransfer.files;
      if (mediaTab === "image") handleFileRead(files);
      else handleVideoRead(files);
    },
    [mediaTab, images]
  );

  const handleRemoveImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddTag = (tag?: string) => {
    const val = (tag || tagInput).trim().replace(/^#+/, "");
    if (val && !tags.includes(val) && tags.length < 10) {
      setTags((prev) => [...prev, val]);
      setTagInput("");
      setShowTopicSug(false);
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleAddTag();
    }
    if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const insertEmoji = (emoji: string) => {
    const textarea = contentRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newContent = content.slice(0, start) + emoji + content.slice(end);
    setContent(newContent);
    setShowEmojiPicker(false);
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
      textarea.focus();
    }, 0);
  };

  const handlePublish = async () => {
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 1800));
    setPublishing(false);
    setPublished(true);
    setTimeout(() => {
      navigate("/posts");
    }, 2000);
  };

  const handleSaveDraft = async () => {
    setSavingDraft(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSavingDraft(false);
    setSavedDraft(true);
    setTimeout(() => setSavedDraft(false), 2500);
  };

  const visibilityOptions: { value: Visibility; label: string; icon: any; desc: string }[] = [
    { value: "public", label: "公开", icon: Globe, desc: "所有人可见" },
    { value: "friends", label: "朋友", icon: Users, desc: "仅关注者可见" },
    { value: "private", label: "私密", icon: Lock, desc: "仅自己可见" },
  ];
  const currentVis = visibilityOptions.find((o) => o.value === visibility)!;

  if (published) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div
          className="flex items-center justify-center rounded-full"
          style={{ width: 80, height: 80, background: "linear-gradient(135deg, #FF2442, #FF6D85)", boxShadow: "0 12px 32px rgba(255,36,66,0.35)" }}
        >
          <CheckCircle2 size={40} color="#fff" />
        </div>
        <div style={{ color: "#1a1a1a", fontSize: 22 }}>发布成功！🎉</div>
        <div style={{ color: "#999", fontSize: 14 }}>你的作品正在审核，预计1-2分钟后展示</div>
        <div style={{ color: "#ccc", fontSize: 12 }}>正在跳转到作品管理...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div style={{ color: "#1a1a1a", fontSize: 20 }}>
            {isEdit ? "✏️ 编辑作品" : "✨ 创作发布"}
          </div>
          <div style={{ color: "#999", fontSize: 13, marginTop: 2 }}>
            在右侧实时预览你的作品效果
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSaveDraft}
            disabled={savingDraft}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all hover:bg-gray-50 disabled:opacity-60"
            style={{ fontSize: 14, color: "#555", borderColor: "#e8e8e8" }}
          >
            {savingDraft ? (
              <Loader2 size={15} className="animate-spin" />
            ) : savedDraft ? (
              <CheckCircle2 size={15} style={{ color: "#07C160" }} />
            ) : (
              <Clock size={15} />
            )}
            {savedDraft ? "已保存" : "存草稿"}
          </button>
          <button
            onClick={handlePublish}
            disabled={publishing || (!title && !content && images.length === 0)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #FF2442, #FF6D85)",
              fontSize: 14,
              boxShadow: "0 4px 14px rgba(255,36,66,0.35)",
            }}
          >
            {publishing ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                发布中...
              </>
            ) : (
              <>
                <span>🚀</span>
                立即发布
              </>
            )}
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="flex gap-6 items-start">
        {/* Left: Editor */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Media upload */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <div className="px-5 py-4" style={{ borderBottom: "1px solid #f5f5f5" }}>
              <div className="flex items-center gap-3 mb-1">
                <div
                  className="flex rounded-xl overflow-hidden"
                  style={{ background: "#f5f5f5" }}
                >
                  <button
                    onClick={() => setMediaTab("image")}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all"
                    style={{
                      background: mediaTab === "image" ? "#FF2442" : "transparent",
                      color: mediaTab === "image" ? "#fff" : "#666",
                      fontSize: 13,
                    }}
                  >
                    <ImageIcon size={14} />
                    图片
                  </button>
                  <button
                    onClick={() => setMediaTab("video")}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all"
                    style={{
                      background: mediaTab === "video" ? "#FF2442" : "transparent",
                      color: mediaTab === "video" ? "#fff" : "#666",
                      fontSize: 13,
                    }}
                  >
                    <Video size={14} />
                    视频
                  </button>
                </div>
                {mediaTab === "image" && (
                  <span style={{ color: "#ccc", fontSize: 12 }}>
                    {images.length}/{MAX_IMAGES} 张，建议尺寸 3:4
                  </span>
                )}
              </div>
            </div>

            <div className="p-5">
              {mediaTab === "image" ? (
                <div>
                  <div className="flex flex-wrap gap-3">
                    {/* Existing images */}
                    {images.map((src, idx) => (
                      <div
                        key={idx}
                        className="relative rounded-xl overflow-hidden flex-shrink-0 group"
                        style={{ width: 100, height: 100 }}
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                        {idx === 0 && (
                          <div
                            className="absolute bottom-0 left-0 right-0 text-center py-1"
                            style={{ background: "rgba(255,36,66,0.85)", color: "#fff", fontSize: 10 }}
                          >
                            封面
                          </div>
                        )}
                        <button
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ width: 20, height: 20, background: "rgba(0,0,0,0.6)" }}
                        >
                          <X size={12} color="#fff" />
                        </button>
                      </div>
                    ))}

                    {/* Add image button */}
                    {images.length < MAX_IMAGES && (
                      <div
                        className={`flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all border-2 border-dashed flex-shrink-0 ${
                          isDragging ? "scale-95" : "hover:border-red-300 hover:bg-red-50"
                        }`}
                        style={{
                          width: 100,
                          height: 100,
                          borderColor: isDragging ? "#FF2442" : "#e0e0e0",
                          background: isDragging ? "#FFF0F2" : "#fafafa",
                        }}
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                      >
                        <Plus size={20} style={{ color: isDragging ? "#FF2442" : "#ccc" }} />
                        <span style={{ color: isDragging ? "#FF2442" : "#ccc", fontSize: 11, marginTop: 4 }}>
                          {isDragging ? "释放上传" : "添加图片"}
                        </span>
                      </div>
                    )}
                  </div>

                  {images.length === 0 && (
                    <div
                      className={`mt-3 flex flex-col items-center justify-center rounded-xl border-2 border-dashed cursor-pointer transition-all py-10 ${
                        isDragging ? "scale-[0.98]" : "hover:border-red-300 hover:bg-red-50"
                      }`}
                      style={{
                        borderColor: isDragging ? "#FF2442" : "#e8e8e8",
                        background: isDragging ? "#FFF0F2" : "#fafafa",
                      }}
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                    >
                      <Upload size={28} style={{ color: isDragging ? "#FF2442" : "#d0d0d0" }} />
                      <div style={{ color: isDragging ? "#FF2442" : "#666", fontSize: 14, marginTop: 10 }}>
                        {isDragging ? "释放以上传图片" : "点击或拖拽上传图片"}
                      </div>
                      <div style={{ color: "#ccc", fontSize: 12, marginTop: 4 }}>
                        支持 JPG、PNG、WEBP，最多 {MAX_IMAGES} 张
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  {videoUrl ? (
                    <div className="relative rounded-xl overflow-hidden" style={{ background: "#000", paddingTop: "56.25%" }}>
                      <video
                        src={videoUrl}
                        controls
                        className="absolute inset-0 w-full h-full"
                      />
                      <button
                        onClick={() => setVideoUrl("")}
                        className="absolute top-3 right-3 flex items-center justify-center rounded-full"
                        style={{ width: 28, height: 28, background: "rgba(0,0,0,0.6)", zIndex: 10 }}
                      >
                        <X size={14} color="#fff" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed cursor-pointer transition-all py-12 hover:border-red-300 hover:bg-red-50"
                      style={{ borderColor: "#e8e8e8", background: "#fafafa" }}
                      onClick={() => videoInputRef.current?.click()}
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                    >
                      <Video size={32} style={{ color: "#d0d0d0" }} />
                      <div style={{ color: "#666", fontSize: 14, marginTop: 10 }}>点击或拖拽上传视频</div>
                      <div style={{ color: "#ccc", fontSize: 12, marginTop: 4 }}>
                        支持 MP4、MOV，建议时长60秒以内，最大500MB
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFileRead(e.target.files)}
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => handleVideoRead(e.target.files)}
            />
          </div>

          {/* Title */}
          <div
            className="rounded-2xl p-5"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <label className="flex items-center gap-2 mb-3" style={{ color: "#1a1a1a", fontSize: 14 }}>
              <div
                className="flex items-center justify-center rounded-lg"
                style={{ width: 26, height: 26, background: "#FFF0F2" }}
              >
                <span style={{ fontSize: 13 }}>📝</span>
              </div>
              笔记标题
              <span style={{ color: "#ccc", fontSize: 12 }}>（可选）</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value.slice(0, MAX_TITLE))}
                placeholder="填写标题，让更多人发现你的笔记..."
                className="w-full rounded-xl px-4 py-3 transition-all outline-none"
                style={{
                  background: "#fafafa",
                  border: "1.5px solid",
                  borderColor: activeSection === "title" ? "#FF2442" : "#f0f0f0",
                  fontSize: 14,
                  color: "#1a1a1a",
                }}
                onFocus={() => setActiveSection("title")}
                onBlur={() => setActiveSection(null)}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2"
                style={{ color: title.length >= MAX_TITLE ? "#FF2442" : "#ccc", fontSize: 12 }}
              >
                {title.length}/{MAX_TITLE}
              </span>
            </div>
          </div>

          {/* Content */}
          <div
            className="rounded-2xl p-5"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <label className="flex items-center gap-2 mb-3" style={{ color: "#1a1a1a", fontSize: 14 }}>
              <div
                className="flex items-center justify-center rounded-lg"
                style={{ width: 26, height: 26, background: "#FFF6E8" }}
              >
                <AlignLeft size={14} style={{ color: "#FF9500" }} />
              </div>
              正文内容
            </label>

            {/* Toolbar */}
            <div className="flex items-center gap-2 mb-2 relative">
              <button
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                title="插入表情"
              >
                <Smile size={16} style={{ color: "#666" }} />
              </button>
              <div style={{ width: 1, height: 16, background: "#e8e8e8" }} />
              <div style={{ color: "#ccc", fontSize: 12, marginLeft: 4 }}>支持换行和表情符号</div>

              {/* Emoji picker */}
              {showEmojiPicker && (
                <div
                  className="absolute top-10 left-0 rounded-xl p-3 z-20"
                  style={{
                    background: "#fff",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                    border: "1px solid #f0f0f0",
                    width: 280,
                  }}
                >
                  <div className="flex flex-wrap gap-2">
                    {emojis.map((e) => (
                      <button
                        key={e}
                        onClick={() => insertEmoji(e)}
                        className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-lg"
                      >
                        {e}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <textarea
                ref={contentRef}
                value={content}
                onChange={(e) => setContent(e.target.value.slice(0, MAX_CONTENT))}
                placeholder="分享你的故事、经验或感受... ✨&#10;&#10;支持换行，让内容更易读"
                rows={8}
                className="w-full rounded-xl px-4 py-3 transition-all outline-none resize-none"
                style={{
                  background: "#fafafa",
                  border: "1.5px solid",
                  borderColor: activeSection === "content" ? "#FF2442" : "#f0f0f0",
                  fontSize: 14,
                  color: "#1a1a1a",
                  lineHeight: 1.8,
                }}
                onFocus={() => setActiveSection("content")}
                onBlur={() => setActiveSection(null)}
              />
              <span
                className="absolute right-4 bottom-3"
                style={{ color: content.length >= MAX_CONTENT * 0.9 ? "#FF2442" : "#ccc", fontSize: 12 }}
              >
                {content.length}/{MAX_CONTENT}
              </span>
            </div>
          </div>

          {/* Tags / Topics */}
          <div
            className="rounded-2xl p-5 relative"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <label className="flex items-center gap-2 mb-3" style={{ color: "#1a1a1a", fontSize: 14 }}>
              <div
                className="flex items-center justify-center rounded-lg"
                style={{ width: 26, height: 26, background: "#EEF3FF" }}
              >
                <Hash size={14} style={{ color: "#4F7FFF" }} />
              </div>
              话题标签
              <span style={{ color: "#ccc", fontSize: 12 }}>（最多10个）</span>
            </label>

            {/* Tag chips + input */}
            <div
              className="flex flex-wrap gap-2 rounded-xl px-3 py-2 min-h-[48px]"
              style={{
                background: "#fafafa",
                border: "1.5px solid",
                borderColor: activeSection === "tags" ? "#FF2442" : "#f0f0f0",
              }}
              onClick={() => {
                setActiveSection("tags");
                document.getElementById("tag-input")?.focus();
              }}
            >
              {tags.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-1 rounded-full px-3 py-1"
                  style={{ background: "#EEF3FF", color: "#4F7FFF", fontSize: 13 }}
                >
                  <Hash size={11} />
                  {tag}
                  <button
                    onClick={(e) => { e.stopPropagation(); setTags((prev) => prev.filter((t) => t !== tag)); }}
                    className="ml-0.5"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              {tags.length < 10 && (
                <input
                  id="tag-input"
                  type="text"
                  value={tagInput}
                  onChange={(e) => {
                    setTagInput(e.target.value);
                    setShowTopicSug(e.target.value.length > 0);
                  }}
                  onKeyDown={handleTagKeyDown}
                  onFocus={() => { setActiveSection("tags"); setShowTopicSug(true); }}
                  onBlur={() => setTimeout(() => { setShowTopicSug(false); setActiveSection(null); }, 200)}
                  placeholder={tags.length === 0 ? "输入话题后按空格或回车添加..." : "继续添加..."}
                  className="flex-1 min-w-32 outline-none bg-transparent py-1"
                  style={{ fontSize: 14, color: "#1a1a1a", minWidth: 160 }}
                />
              )}
            </div>

            {/* Topic suggestions */}
            {showTopicSug && (
              <div
                className="absolute left-5 right-5 rounded-xl overflow-hidden z-10 mt-1"
                style={{ background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", border: "1px solid #f0f0f0" }}
              >
                <div className="px-4 py-2" style={{ color: "#999", fontSize: 11, borderBottom: "1px solid #f5f5f5" }}>
                  推荐话题
                </div>
                <div className="flex flex-wrap gap-2 p-3">
                  {topicSuggestions
                    .filter((t) => !tags.includes(t) && (!tagInput || t.includes(tagInput)))
                    .slice(0, 8)
                    .map((topic) => (
                      <button
                        key={topic}
                        onMouseDown={(e) => { e.preventDefault(); handleAddTag(topic); }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors hover:bg-blue-50"
                        style={{ background: "#f5f5f5", color: "#555", fontSize: 13 }}
                      >
                        <Hash size={11} />
                        {topic}
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Location */}
          <div
            className="rounded-2xl p-5 relative"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <label className="flex items-center gap-2 mb-3" style={{ color: "#1a1a1a", fontSize: 14 }}>
              <div
                className="flex items-center justify-center rounded-lg"
                style={{ width: 26, height: 26, background: "#E8F9EF" }}
              >
                <MapPin size={14} style={{ color: "#07C160" }} />
              </div>
              添加地点
              <span style={{ color: "#ccc", fontSize: 12 }}>（可选）</span>
            </label>
            <div className="relative">
              <MapPin size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#ccc" }} />
              <input
                type="text"
                value={location}
                onChange={(e) => { setLocation(e.target.value); setShowLocationSug(true); }}
                onFocus={() => setShowLocationSug(true)}
                onBlur={() => setTimeout(() => setShowLocationSug(false), 200)}
                placeholder="搜索或选择地点..."
                className="w-full rounded-xl pl-10 pr-4 py-3 transition-all outline-none"
                style={{
                  background: "#fafafa",
                  border: "1.5px solid",
                  borderColor: activeSection === "location" ? "#FF2442" : "#f0f0f0",
                  fontSize: 14,
                  color: "#1a1a1a",
                }}
                onInput={() => setActiveSection("location")}
              />
              {location && (
                <button
                  onClick={() => setLocation("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X size={14} style={{ color: "#ccc" }} />
                </button>
              )}
            </div>
            {showLocationSug && (
              <div
                className="absolute left-5 right-5 rounded-xl overflow-hidden z-10 mt-1"
                style={{ background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", border: "1px solid #f0f0f0" }}
              >
                {locationSuggestions
                  .filter((l) => !location || l.includes(location))
                  .slice(0, 6)
                  .map((loc) => (
                    <button
                      key={loc}
                      onMouseDown={(e) => { e.preventDefault(); setLocation(loc); setShowLocationSug(false); }}
                      className="flex items-center gap-3 w-full px-4 py-3 text-left transition-colors hover:bg-gray-50"
                      style={{ fontSize: 14, color: "#333", borderBottom: "1px solid #f5f5f5" }}
                    >
                      <MapPin size={14} style={{ color: "#07C160" }} />
                      {loc}
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Visibility */}
          <div
            className="rounded-2xl p-5"
            style={{ background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            <label className="flex items-center gap-2 mb-3" style={{ color: "#1a1a1a", fontSize: 14 }}>
              <div
                className="flex items-center justify-center rounded-lg"
                style={{ width: 26, height: 26, background: "#f5f5f5" }}
              >
                <Eye size={14} style={{ color: "#666" }} />
              </div>
              可见范围
            </label>
            <div className="flex gap-3">
              {visibilityOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setVisibility(opt.value)}
                  className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all"
                  style={{
                    borderColor: visibility === opt.value ? "#FF2442" : "#f0f0f0",
                    background: visibility === opt.value ? "#FFF0F2" : "#fafafa",
                    color: visibility === opt.value ? "#FF2442" : "#666",
                  }}
                >
                  <opt.icon size={18} />
                  <span style={{ fontSize: 13 }}>{opt.label}</span>
                  <span style={{ fontSize: 11, color: "#999" }}>{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom actions (mobile) */}
          <div className="flex gap-3 lg:hidden">
            <button
              onClick={handleSaveDraft}
              className="flex-1 py-3 rounded-xl border transition-all hover:bg-gray-50"
              style={{ fontSize: 14, color: "#555", borderColor: "#e8e8e8" }}
            >
              存草稿
            </button>
            <button
              onClick={handlePublish}
              disabled={publishing || (!title && !content && images.length === 0)}
              className="flex-1 py-3 rounded-xl text-white transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #FF2442, #FF6D85)", fontSize: 14 }}
            >
              {publishing ? "发布中..." : "立即发布"}
            </button>
          </div>
        </div>

        {/* Right: Phone Preview (sticky) */}
        <div className="hidden lg:flex flex-col flex-shrink-0 sticky top-24" style={{ width: 320 }}>
          <PhonePreview
            title={title}
            content={content}
            tags={tags}
            images={images}
            videoUrl={videoUrl}
            location={location}
          />
        </div>
      </div>
    </div>
  );
}
