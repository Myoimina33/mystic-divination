"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DivinationType } from "@/data/divination";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";

interface DivinationCardProps {
  item: DivinationType;
  index: number;
}

export function DivinationCard({ item, index }: DivinationCardProps) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      {item.available ? (
        <Link href={item.path}>
          <CardInner item={item} Icon={Icon} />
        </Link>
      ) : (
        <CardInner item={item} Icon={Icon} disabled />
      )}
    </motion.div>
  );
}

function CardInner({
  item,
  Icon,
  disabled,
}: {
  item: DivinationType;
  Icon: DivinationType["icon"];
  disabled?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-700/40",
        "bg-gradient-to-br from-white via-white to-zinc-50 dark:from-zinc-800/80 dark:via-zinc-800/60 dark:to-zinc-900/80",
        "p-6 transition-all duration-300",
        !disabled && "hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-1 cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {/* 装饰光晕 */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20"
        style={{ backgroundColor: item.color }}
      />

      {/* 标签 */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{
            backgroundColor: `${item.color}15`,
          }}
        >
          <Icon size={22} style={{ color: item.color }} />
        </div>
        <div className="flex gap-1.5">
          {item.tag && (
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
              style={{
                backgroundColor: `${item.color}20`,
                color: item.color,
              }}
            >
              {item.tag}
            </span>
          )}
          {disabled && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-400 dark:text-zinc-500 uppercase tracking-wide flex items-center gap-1">
              <Lock size={10} />
              即将
            </span>
          )}
        </div>
      </div>

      {/* 标题 */}
      <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100 mb-1">
        {item.name}
      </h3>
      <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-mono tracking-wide mb-3 uppercase">
        {item.nameEn}
      </p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
        {item.description}
      </p>
    </div>
  );
}
