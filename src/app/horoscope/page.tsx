"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, ArrowLeft, Loader2, CalendarDays, Moon, Star } from "lucide-react";
import Link from "next/link";

const ZODIAC_SIGNS = [
  { id: "aries", name: "白羊座", emoji: "♈", date: "3.21-4.19", element: "火", color: "#E53935" },
  { id: "taurus", name: "金牛座", emoji: "♉", date: "4.20-5.20", element: "土", color: "#6D4C41" },
  { id: "gemini", name: "双子座", emoji: "♊", date: "5.21-6.21", element: "风", color: "#FFB300" },
  { id: "cancer", name: "巨蟹座", emoji: "♋", date: "6.22-7.22", element: "水", color: "#00897B" },
  { id: "leo", name: "狮子座", emoji: "♌", date: "7.23-8.22", element: "火", color: "#FF6F00" },
  { id: "virgo", name: "处女座", emoji: "♍", date: "8.23-9.22", element: "土", color: "#5C6BC0" },
  { id: "libra", name: "天秤座", emoji: "♎", date: "9.23-10.23", element: "风", color: "#AB47BC" },
  { id: "scorpio", name: "天蝎座", emoji: "♏", date: "10.24-11.22", element: "水", color: "#8E24AA" },
  { id: "sagittarius", name: "射手座", emoji: "♐", date: "11.23-12.21", element: "火", color: "#D84315" },
  { id: "capricorn", name: "摩羯座", emoji: "♑", date: "12.22-1.19", element: "土", color: "#37474F" },
  { id: "aquarius", name: "水瓶座", emoji: "♒", date: "1.20-2.18", element: "风", color: "#0288D1" },
  { id: "pisces", name: "双鱼座", emoji: "♓", date: "2.19-3.20", element: "水", color: "#7B1FA2" },
];

type Period = "daily" | "weekly" | "monthly";

export default function HoroscopePage() {
  const [selected, setSelected] = useState("");
  const [period, setPeriod] = useState<Period>("daily");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);

  const handleDivine = async () => {
    if (!selected) return;
    setLoading(true);
    setResult("");
    setStreaming(true);

    const sign = ZODIAC_SIGNS.find((z) => z.id === selected);
    const periodLabels = { daily: "今日", weekly: "本周", monthly: "本月" };

    try {
      const response = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "horoscope",
          data: {
            sign: sign?.name,
            period: periodLabels[period],
          },
        }),
      });

      if (!response.ok) throw new Error("请求失败");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const text = line.slice(6);
              if (text === "[DONE]") continue;
              fullText += text;
              setResult(fullText);
            }
          }
        }
      }
    } catch {
      setResult("抱歉，AI解读服务暂时不可用。请稍后重试。");
    } finally {
      setLoading(false);
      setStreaming(false);
    }
  };

  const selectedSign = ZODIAC_SIGNS.find((z) => z.id === selected);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <ArrowLeft size={20} className="text-zinc-500" />
          </Link>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <Sun size={16} className="text-white" />
          </div>
          <h1 className="font-bold text-zinc-800 dark:text-zinc-100">星座运势</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">
            星座运势解读
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8">
            选择星座和时段，AI为您解读专属运势
          </p>

          {/* 星座选择 */}
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 mb-8">
            {ZODIAC_SIGNS.map((sign) => (
              <motion.button
                key={sign.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(sign.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  selected === sign.id
                    ? "border-amber-400 dark:border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg shadow-amber-500/10"
                    : "border-zinc-200 dark:border-zinc-700 hover:border-amber-300 dark:hover:border-amber-600"
                }`}
              >
                <div className="text-2xl mb-1">{sign.emoji}</div>
                <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {sign.name}
                </div>
                <div className="text-[10px] text-zinc-400">{sign.date}</div>
              </motion.button>
            ))}
          </div>

          {/* 时段选择 */}
          {selectedSign && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
              <div className="flex items-center gap-4 mb-6 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50">
                <span className="text-4xl">{selectedSign.emoji}</span>
                <div>
                  <div className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
                    {selectedSign.name}
                  </div>
                  <div className="text-sm text-zinc-400">
                    {selectedSign.date} · {selectedSign.element}象星座
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mb-6">
                {([
                  { id: "daily", label: "今日运势", icon: Sun },
                  { id: "weekly", label: "本周运势", icon: CalendarDays },
                  { id: "monthly", label: "本月运势", icon: Moon },
                ] as const).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { setPeriod(p.id); setResult(""); }}
                    className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ${
                      period === p.id
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/20"
                        : "border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 hover:border-amber-300"
                    }`}
                  >
                    <p.icon size={16} />
                    {p.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleDivine}
                disabled={loading}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:from-amber-600 hover:to-orange-700 disabled:opacity-40 transition-all"
              >
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" />解读中...</>
                ) : (
                  <><Star size={18} />查看运势</>
                )}
              </button>
            </motion.div>
          )}

          {(result || loading) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-2 h-2 rounded-full ${streaming ? "bg-green-500 animate-pulse" : "bg-zinc-300"}`} />
                <span className="text-xs font-medium text-zinc-400">
                  {streaming ? "AI 解读中..." : "解读完成"}
                </span>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {result || (
                  <div className="flex items-center gap-3 text-zinc-400">
                    <Loader2 size={18} className="animate-spin" />
                    <span>星辰正在为您揭示运势...</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
