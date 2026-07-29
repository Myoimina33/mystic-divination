"use client";

import { divinationTypes, getAvailableDivinations, getByCategory } from "@/data/divination";
import { DivinationCard } from "@/components/ui/divination-card";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { motion } from "framer-motion";
import { Sparkles, Compass, Globe, Zap } from "lucide-react";

export default function Home() {
  const eastern = getByCategory("eastern");
  const western = getByCategory("western");
  const featured = getByCategory("featured");
  const available = getAvailableDivinations();

  return (
    <div className="flex flex-col flex-1 bg-[var(--background)]">
      {/* 顶栏 */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg text-zinc-800 dark:text-zinc-100">
              玄机阁
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded font-mono bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
              BETA
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero 区域 */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        {/* 背景装饰 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/5 via-transparent to-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-amber-500/5 via-transparent to-pink-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100 mb-4">
              <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                探索命运
              </span>
              ，洞见未来
            </h1>
            <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
              融合八字命理、紫微斗数、塔罗占卜、星座运势等{" "}
              <span className="font-semibold text-purple-600 dark:text-purple-400">
                {available.length}+ 种占卜体系
              </span>
              ，让古老智慧与 AI 前沿科技为你解读命运密码
            </p>
          </motion.div>

          {/* 统计栏 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center gap-8 sm:gap-16 mt-10"
          >
            {[
              { icon: Compass, label: "东方玄学", value: "6种" },
              { icon: Globe, label: "西方玄学", value: "3种" },
              { icon: Zap, label: "创新功能", value: "5种" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon
                  size={20}
                  className="mx-auto mb-2 text-purple-500 dark:text-purple-400"
                />
                <div className="text-lg font-bold text-zinc-800 dark:text-zinc-200">
                  {stat.value}
                </div>
                <div className="text-xs text-zinc-400 dark:text-zinc-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 占卜广场 */}
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12 w-full">
        {/* 东方玄学 */}
        <Section title="东方玄学" subtitle="千年智慧，一卦通明" items={eastern} />

        {/* 西方玄学 */}
        <Section title="西方玄学" subtitle="星辰指引，塔罗启悟" items={western} />

        {/* 特色功能 */}
        <Section title="创新特色" subtitle="古今融合，前所未有" items={featured} />
      </main>

      {/* 底部 */}
      <footer className="border-t border-[var(--border)] py-8 text-center">
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          玄机阁 · 全品类AI玄学占卜平台 &copy; {new Date().getFullYear()}
        </p>
        <p className="text-xs text-zinc-300 dark:text-zinc-600 mt-1">
          命理文化仅供参考，请勿迷信。探索命运，更要把握当下。
        </p>
      </footer>
    </div>
  );
}

function Section({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: typeof divinationTypes;
}) {
  return (
    <section className="mb-14">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
          {title}
        </h2>
        <p className="text-sm text-zinc-400 dark:text-zinc-500 mt-1">
          {subtitle}
        </p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <DivinationCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
