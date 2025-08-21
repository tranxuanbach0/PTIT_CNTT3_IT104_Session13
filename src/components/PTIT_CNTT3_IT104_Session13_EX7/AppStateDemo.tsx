import { useState } from "react";

type Theme = "light" | "dark";
type Language = "english" | "vietnamese";

export default function AppStateDemo() {
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguage] = useState<Language>("vietnamese");

  const isLight = theme === "light";
  const isEnglish = language === "english";

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-neutral-100">
      <div className="flex flex-col items-center gap-6">
        {/* Khung hiển thị giống yêu cầu bài */}
        <div
          style={{
            width: 300,
            padding: 20,
            borderRadius: 12,
            border: "1px solid #ddd",
            backgroundColor: isLight ? "#ffffff" : "#000000",
            color: isLight ? "#000000" : "#ffffff",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ margin: 0, fontWeight: 700 }}>
            Nền: {isLight ? "Sáng" : "Tối"}
          </h3>
          <p style={{ marginTop: 8, fontSize: 18, fontWeight: 700 }}>
            Ngôn ngữ: {isEnglish ? "English" : "Tiếng Việt"}
          </p>
        </div>

        {/* Cụm điều khiển state */}
        <div className="flex gap-3">
          <button
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            className="px-4 py-2 rounded-xl border hover:opacity-90"
            style={{
              background: "#f1f5f9",
              borderColor: "#cbd5e1",
              fontWeight: 600,
            }}
          >
            Đổi Theme
          </button>

          <button
            onClick={() =>
              setLanguage((l) => (l === "english" ? "vietnamese" : "english"))
            }
            className="px-4 py-2 rounded-xl border hover:opacity-90"
            style={{
              background: "#f1f5f9",
              borderColor: "#cbd5e1",
              fontWeight: 600,
            }}
          >
            Đổi Ngôn ngữ
          </button>
        </div>
      </div>
    </div>
  );
}
