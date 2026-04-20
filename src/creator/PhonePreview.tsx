import { useState } from "react";
import { Heart, MessageCircle, Star, Share2, ChevronLeft, ChevronRight, MapPin, MoreHorizontal } from "lucide-react";

interface PhonePreviewProps {
  title: string;
  content: string;
  tags: string[];
  images: string[];
  videoUrl: string;
  location: string;
  username?: string;
}

export function PhonePreview({
  title,
  content,
  tags,
  images,
  videoUrl,
  location,
  username = "创作者小薯",
}: PhonePreviewProps) {
  const [imgIndex, setImgIndex] = useState(0);

  const hasMedia = images.length > 0 || videoUrl;
  const isEmpty = !title && !content && !hasMedia && tags.length === 0;

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => Math.max(0, i - 1));
  };
  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => Math.min(images.length - 1, i + 1));
  };

  return (
    <div className="flex flex-col items-center">
      <div
        className="mb-3 px-3 py-1 rounded-full"
        style={{ background: "#FFF0F2", color: "#FF2442", fontSize: 12 }}
      >
        📱 手机预览
      </div>

      {/* Phone frame */}
      <div
        className="relative flex-shrink-0"
        style={{
          width: 295,
          height: 620,
          background: "#1a1a1a",
          borderRadius: 44,
          padding: 10,
          boxShadow: "0 25px 60px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.1)",
        }}
      >
        {/* Side buttons */}
        <div
          className="absolute"
          style={{ left: -3, top: 100, width: 3, height: 30, background: "#333", borderRadius: "2px 0 0 2px" }}
        />
        <div
          className="absolute"
          style={{ left: -3, top: 145, width: 3, height: 50, background: "#333", borderRadius: "2px 0 0 2px" }}
        />
        <div
          className="absolute"
          style={{ left: -3, top: 205, width: 3, height: 50, background: "#333", borderRadius: "2px 0 0 2px" }}
        />
        <div
          className="absolute"
          style={{ right: -3, top: 150, width: 3, height: 70, background: "#333", borderRadius: "0 2px 2px 0" }}
        />

        {/* Screen */}
        <div
          className="relative overflow-hidden"
          style={{
            width: "100%",
            height: "100%",
            background: "#fff",
            borderRadius: 36,
          }}
        >
          {/* Dynamic island */}
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 z-20"
            style={{ width: 100, height: 28, background: "#000", borderRadius: 20 }}
          />

          {/* Status bar */}
          <div
            className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 z-10"
            style={{ height: 50, paddingTop: 10 }}
          >
            <span style={{ color: "#000", fontSize: 13 }}>9:41</span>
            <div className="flex items-center gap-1">
              <svg width="16" height="12" viewBox="0 0 16 12" fill="#000">
                <rect x="0" y="4" width="3" height="8" rx="1" />
                <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" />
                <rect x="9" y="1" width="3" height="11" rx="1" />
                <rect x="13.5" y="0" width="3" height="12" rx="1" opacity="0.3" />
              </svg>
              <svg width="16" height="12" viewBox="0 0 24 12" fill="#000">
                <path d="M1 3.5A12.5 12.5 0 0 1 23 3.5" strokeWidth="2" stroke="#000" fill="none" />
                <path d="M4 6.5A9 9 0 0 1 20 6.5" strokeWidth="2" stroke="#000" fill="none" />
                <path d="M7.5 9.5A5.5 5.5 0 0 1 16.5 9.5" strokeWidth="2" stroke="#000" fill="none" />
                <circle cx="12" cy="12" r="1.5" fill="#000" />
              </svg>
              <svg width="26" height="13" viewBox="0 0 26 13">
                <rect x="0" y="0.5" width="23" height="12" rx="3.5" stroke="#000" strokeOpacity="0.35" />
                <rect x="1.5" y="2" width="18" height="9" rx="2" fill="#000" />
                <path d="M24.5 4.5v4a2 2 0 0 0 0-4z" fill="#000" fillOpacity="0.4" />
              </svg>
            </div>
          </div>

          {/* App content */}
          <div className="absolute inset-0 flex flex-col" style={{ paddingTop: 50 }}>
            {/* Nav bar */}
            <div
              className="flex items-center justify-between px-4 py-2 flex-shrink-0"
              style={{ borderBottom: "1px solid #f5f5f5" }}
            >
              <button className="p-1">
                <ChevronLeft size={20} style={{ color: "#1a1a1a" }} />
              </button>
              <div style={{ color: "#1a1a1a", fontSize: 14 }}>笔记详情</div>
              <button className="p-1">
                <MoreHorizontal size={20} style={{ color: "#1a1a1a" }} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              {isEmpty ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 px-6">
                  <div style={{ fontSize: 40 }}>📝</div>
                  <div style={{ color: "#ccc", fontSize: 13, textAlign: "center", lineHeight: 1.6 }}>
                    开始创作吧！<br />
                    左边填写内容后<br />
                    这里实时预览效果
                  </div>
                </div>
              ) : (
                <>
                  {/* Media area */}
                  {(images.length > 0 || videoUrl) && (
                    <div className="relative" style={{ width: "100%", paddingTop: "100%", background: "#f0f0f0" }}>
                      {images.length > 0 ? (
                        <>
                          <img
                            src={images[imgIndex]}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          {images.length > 1 && (
                            <>
                              {imgIndex > 0 && (
                                <button
                                  onClick={prevImg}
                                  className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full"
                                  style={{ width: 28, height: 28, background: "rgba(0,0,0,0.4)" }}
                                >
                                  <ChevronLeft size={16} color="#fff" />
                                </button>
                              )}
                              {imgIndex < images.length - 1 && (
                                <button
                                  onClick={nextImg}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full"
                                  style={{ width: 28, height: 28, background: "rgba(0,0,0,0.4)" }}
                                >
                                  <ChevronRight size={16} color="#fff" />
                                </button>
                              )}
                              {/* Dots */}
                              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                                {images.map((_, i) => (
                                  <div
                                    key={i}
                                    onClick={(e) => { e.stopPropagation(); setImgIndex(i); }}
                                    className="rounded-full transition-all duration-200 cursor-pointer"
                                    style={{
                                      width: i === imgIndex ? 16 : 6,
                                      height: 6,
                                      background: i === imgIndex ? "#FF2442" : "rgba(255,255,255,0.7)",
                                    }}
                                  />
                                ))}
                              </div>
                              {/* Count */}
                              <div
                                className="absolute top-3 right-3 px-2 py-0.5 rounded-full"
                                style={{ background: "rgba(0,0,0,0.5)", color: "#fff", fontSize: 10 }}
                              >
                                {imgIndex + 1}/{images.length}
                              </div>
                            </>
                          )}
                        </>
                      ) : videoUrl ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "#1a1a1a" }}>
                          <div
                            className="flex items-center justify-center rounded-full"
                            style={{ width: 48, height: 48, background: "rgba(255,255,255,0.2)" }}
                          >
                            <span style={{ color: "#fff", fontSize: 20, marginLeft: 4 }}>▶</span>
                          </div>
                          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 8 }}>视频预览</div>
                        </div>
                      ) : null}
                    </div>
                  )}

                  {/* Post info */}
                  <div className="px-4 py-3">
                    {/* Title */}
                    {title && (
                      <div style={{ color: "#1a1a1a", fontSize: 15, lineHeight: 1.5, marginBottom: 8 }}>
                        {title}
                      </div>
                    )}

                    {/* Content */}
                    {content && (
                      <div style={{ color: "#555", fontSize: 13, lineHeight: 1.7, marginBottom: 10, whiteSpace: "pre-wrap" }}>
                        {content.length > 120 ? content.slice(0, 120) + "..." : content}
                      </div>
                    )}

                    {/* Tags */}
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            style={{ color: "#4F7FFF", fontSize: 12, background: "#EEF3FF", padding: "2px 8px", borderRadius: 20 }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Location */}
                    {location && (
                      <div className="flex items-center gap-1 mb-3" style={{ color: "#999", fontSize: 11 }}>
                        <MapPin size={11} />
                        {location}
                      </div>
                    )}

                    {/* User info row */}
                    <div className="flex items-center gap-2 py-3" style={{ borderTop: "1px solid #f5f5f5" }}>
                      <img
                        src="https://images.unsplash.com/photo-1557353425-09253747c2bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80"
                        alt=""
                        className="rounded-full object-cover flex-shrink-0"
                        style={{ width: 30, height: 30 }}
                      />
                      <div style={{ color: "#1a1a1a", fontSize: 12 }} className="flex-1 truncate">
                        {username}
                      </div>
                      <button
                        className="px-3 py-1 rounded-full text-white flex-shrink-0"
                        style={{ background: "#FF2442", fontSize: 11 }}
                      >
                        关注
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Bottom interaction bar */}
            <div
              className="flex items-center justify-between px-4 py-3 flex-shrink-0"
              style={{ borderTop: "1px solid #f5f5f5", background: "#fff" }}
            >
              <div
                className="flex items-center gap-2 flex-1 rounded-full px-3 py-1.5"
                style={{ background: "#f5f5f5", fontSize: 11, color: "#999" }}
              >
                说点什么...
              </div>
              <div className="flex items-center gap-4 ml-3">
                <div className="flex flex-col items-center gap-0.5">
                  <Heart size={20} style={{ color: "#999" }} />
                  <span style={{ color: "#999", fontSize: 10 }}>赞</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <Star size={20} style={{ color: "#999" }} />
                  <span style={{ color: "#999", fontSize: 10 }}>收藏</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <Share2 size={18} style={{ color: "#999" }} />
                  <span style={{ color: "#999", fontSize: 10 }}>分享</span>
                </div>
              </div>
            </div>

            {/* Home indicator */}
            <div className="flex justify-center pb-2 pt-1 flex-shrink-0">
              <div style={{ width: 100, height: 4, background: "#1a1a1a", borderRadius: 2, opacity: 0.15 }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ color: "#ccc", fontSize: 11, marginTop: 12, textAlign: "center" }}>
        以上为预览效果，实际发布后显示可能略有差异
      </div>
    </div>
  );
}
