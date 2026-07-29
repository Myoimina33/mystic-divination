"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Compass, ArrowLeft, Send, Loader2 } from "lucide-react";
import Link from "next/link";

export default function BaZiPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    year: "",
    month: "",
    day: "",
    hour: "",
    gender: "male",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [streaming, setStreaming] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.year || !form.month || !form.day) return;

    setLoading(true);
    setResult("");
    setStreaming(true);

    try {
      const response = await fetch("/api/divination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "bazi",
          data: {
            name: form.name || "缘主",
            year: parseInt(form.year),
            month: parseInt(form.month),
            day: parseInt(form.day),
            hour: parseInt(form.hour) || 12,
            gender: form.gender,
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
    } catch (error) {
      setResult("抱歉，AI解读服务暂时不可用。请稍后重试。\n\n💡 提示：请确保已配置 API Key。");
    } finally {
      setLoading(false);
      setStreaming(false);
    }
  };

  const updateField = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <ArrowLeft size={20} className="text-zinc-500" />
          </Link>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center">
            <Compass size={16} className="text-white" />
          </div>
          <h1 className="font-bold text-zinc-800 dark:text-zinc-100">八字命理</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">
            AI 八字命理解读
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8">
            输入出生信息，AI将为您排盘并深度解读命理格局、五行强弱、大运流年
          </p>

          <form onSubmit={handleSubmit} className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            <div className="col-span-2 sm:col-span-3">
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
                姓名（选填）
              </label>
              <input
                type="text"
                value={form.name}
                onChange={updateField("name")}
                placeholder="输入您的姓名"
                className="w-full h-11 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 transition-all"
              />
            </div>
            <InputField label="出生年份" value={form.year} onChange={updateField("year")} placeholder="1990" required />
            <InputField label="月份" value={form.month} onChange={updateField("month")} placeholder="5" required />
            <InputField label="日期" value={form.day} onChange={updateField("day")} placeholder="15" required />
            <InputField label="时辰（0-23）" value={form.hour} onChange={updateField("hour")} placeholder="12" />
            <div>
              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
                性别
              </label>
              <select
                value={form.gender}
                onChange={updateField("gender")}
                className="w-full h-11 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 transition-all"
              >
                <option value="male">男</option>
                <option value="female">女</option>
              </select>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <button
                type="submit"
                disabled={loading || !form.year || !form.month || !form.day}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:from-red-700 hover:to-amber-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    排盘解读中...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    开始排盘解读
                  </>
                )}
              </button>
            </div>
          </form>

          {/* 结果区域 */}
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
                    <span>正在生成您的专属命理报告...</span>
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

function InputField({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full h-11 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
}
