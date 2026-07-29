"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowLeft, Loader2, RefreshCw } from "lucide-react";
import Link from "next/link";

const SPREADS = [
  { id: "single", name: "单牌占卜", desc: "快速解答，一牌定乾坤", cards: 1 },
  { id: "three", name: "三牌阵", desc: "过去·现在·未来", cards: 3 },
  { id: "love", name: "爱情牌阵", desc: "感情走向深度解析", cards: 5 },
  { id: "celtic", name: "凯尔特十字", desc: "全盘运势综合分析", cards: 10 },
];

const CARD_NAMES = [
  "愚者", "魔术师", "女祭司", "女皇", "皇帝", "教皇", "恋人", "战车",
  "力量", "隐者", "命运之轮", "正义", "倒吊人", "死神", "节制", "恶魔",
  "高塔", "星星", "月亮", "太阳", "审判", "世界",
];

export default function TarotPage() {
  const [step, setStep] = useState<"select" | "draw" | "result">("select");
  const [spread, setSpread] = useState("");
  const [cards, setCards] = useState<
    { name: string; reversed: boolean; revealed: boolean }[]
  >([]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);

  const handleSelectSpread = (spreadId: string) => {
    setSpread(spreadId);
    const config = SPREADS.find((s) => s.id === spreadId);
    if (config) {
      const drawn = Array.from({ length: config.cards }, () => ({
        name: CARD_NAMES[Math.floor(Math.random() * CARD_NAMES.length)],
        reversed: Math.random() > 0.7,
        revealed: false,
      }));
      setCards(drawn);
      setStep("draw");
      setResult("");
    }
  };

  const handleReveal = async (index: number) => {
    const newCards = [...cards];
    newCards[index].revealed = true;
    setCards(newCards);

    // 全部翻完自动请求解读
    if (newCards.every((c) => c.revealed)) {
      await requestReading(newCards);
    }
  };

  const requestReading = async (cardsData: typeof cards) => {
    setLoading(true);
    setStreaming(true);

    try {
      const response = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "tarot",
          data: {
            spread,
            cards: cardsData.map((c) => ({
              name: c.name,
              reversed: c.reversed,
            })),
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

  const handleReset = () => {
    setStep("select");
    setSpread("");
    setCards([]);
    setResult("");
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <ArrowLeft size={20} className="text-zinc-500" />
          </Link>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-600 to-rose-600 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <h1 className="font-bold text-zinc-800 dark:text-zinc-100">塔罗占卜</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {step === "select" && (
            <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">
                选择牌阵
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 mb-8">
                静心凝神，选择适合您问题的牌阵
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SPREADS.map((s, i) => (
                  <motion.button
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => handleSelectSpread(s.id)}
                    className="text-left p-6 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-gradient-to-br from-white via-white to-pink-50 dark:from-zinc-800/80 dark:via-zinc-800/60 dark:to-zinc-900/80 hover:shadow-xl hover:shadow-pink-500/10 hover:-translate-y-1 transition-all"
                  >
                    <div className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mb-1">
                      {s.name}
                    </div>
                    <div className="text-sm text-zinc-400 dark:text-zinc-500 mb-3">
                      {s.desc}
                    </div>
                    <span className="text-xs font-mono text-pink-500 dark:text-pink-400 bg-pink-50 dark:bg-pink-900/20 px-2 py-1 rounded-full">
                      {s.cards} 张牌
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === "draw" && (
            <motion.div key="draw" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
                    抽取塔罗牌
                  </h2>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
                    点击牌面翻开，感受命运指引
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                >
                  <RefreshCw size={16} />
                  重选牌阵
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                {cards.map((card, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 20, rotateY: 180 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateY: card.revealed ? 0 : 180,
                    }}
                    transition={{ delay: i * 0.15 }}
                    onClick={() => !card.revealed && handleReveal(i)}
                    disabled={card.revealed}
                    className={`aspect-[2/3] rounded-2xl flex flex-col items-center justify-center p-4 border-2 transition-all ${
                      card.revealed
                        ? card.reversed
                          ? "border-rose-300 dark:border-rose-700 bg-gradient-to-b from-rose-50 to-white dark:from-rose-900/20 dark:to-zinc-800/80 rotate-180"
                          : "border-purple-300 dark:border-purple-700 bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-zinc-800/80"
                        : "border-zinc-200 dark:border-zinc-700 bg-gradient-to-br from-purple-900 to-indigo-900 cursor-pointer hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-1"
                    }`}
                  >
                    {card.revealed ? (
                      <>
                        <span className="text-3xl mb-2">
                          {card.reversed ? "🔄" : "✨"}
                        </span>
                        <span
                          className={`text-base font-bold text-center leading-tight ${
                            card.reversed
                              ? "text-rose-700 dark:text-rose-300"
                              : "text-purple-700 dark:text-purple-300"
                          }`}
                        >
                          {card.name}
                        </span>
                        <span className="text-[10px] mt-1.5 px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-400">
                          {card.reversed ? "逆位" : "正位"}
                        </span>
                      </>
                    ) : (
                      <div className="text-center">
                        <div className="text-white/40 text-5xl mb-2">✦</div>
                        <div className="text-white/60 text-xs font-mono">
                          点击翻开
                        </div>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {(result || loading) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 p-6 mt-4"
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
                    <span>塔罗牌正在为您揭示答案...</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
