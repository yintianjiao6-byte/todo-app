"use client";

import { useState } from "react";

type Filter = "all" | "active" | "completed";

type TodoTask = {
  id: number;
  text: string;
  completed: boolean;
};

const filters: { label: string; value: Filter }[] = [
  { label: "全部", value: "all" },
  { label: "未完成", value: "active" },
  { label: "已完成", value: "completed" },
];

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<TodoTask[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const addTask = () => {
    const trimmed = task.trim();
    if (!trimmed) return;
    setTasks((current) => [
      { id: Date.now(), text: trimmed, completed: false },
      ...current,
    ]);
    setTask("");
  };

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const visibleTasks = tasks.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  const emptyMessage =
    filter === "completed"
      ? "还没有已完成任务。"
      : filter === "active"
        ? "没有未完成任务，今天很清爽。"
        : "还没有任务，试着在上方添加一个。";

  return (
    <div className="min-h-screen overflow-hidden bg-[#f5f5f7] px-4 py-6 text-[#1d1d1f] transition-colors duration-500 sm:px-6 sm:py-10 dark:bg-[#000000] dark:text-[#f5f5f7]">
      <main className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-3xl flex-col justify-center sm:min-h-[calc(100vh-5rem)]">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6e6e73] dark:text-[#a1a1a6]">
            简单日常
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-normal text-[#1d1d1f] sm:text-7xl dark:text-[#f5f5f7]">
            Todo
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-[#6e6e73] sm:text-xl dark:text-[#a1a1a6]">
            添加任务，保持专注，记录今天的重要事项。
          </p>
        </div>

        <section className="glass-panel rounded-[2rem] border border-white/70 bg-white/75 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.10)] backdrop-blur-2xl transition-all duration-500 sm:p-6 dark:border-white/10 dark:bg-white/[0.08] dark:shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="task-input">
              新任务
            </label>
            <input
              id="task-input"
              value={task}
              onChange={(event) => setTask(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && addTask()}
              className="min-h-14 flex-1 rounded-3xl border border-black/10 bg-white/80 px-5 text-base text-[#1d1d1f] outline-none transition-all duration-300 placeholder:text-[#86868b] focus:border-[#0071e3]/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,113,227,0.14)] sm:text-lg dark:border-white/10 dark:bg-white/10 dark:text-[#f5f5f7] dark:placeholder:text-[#86868b] dark:focus:bg-white/15"
              placeholder="请输入你的待办事项"
            />
            <button
              type="button"
              onClick={addTask}
              className="min-h-14 rounded-3xl bg-[#0071e3] px-8 text-base font-semibold text-white shadow-[0_12px_24px_rgba(0,113,227,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0077ed] hover:shadow-[0_16px_32px_rgba(0,113,227,0.34)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0071e3]/20 active:translate-y-0 dark:shadow-[0_12px_28px_rgba(0,113,227,0.38)]"
            >
              添加
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 rounded-3xl bg-[#f5f5f7]/80 p-1.5 transition-colors duration-500 dark:bg-white/[0.06]">
            {filters.map((item) => {
              const isSelected = filter === item.value;

              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`min-h-11 rounded-[1.35rem] px-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0071e3]/20 sm:text-base ${
                    isSelected
                      ? "bg-white text-[#1d1d1f] shadow-[0_8px_22px_rgba(0,0,0,0.08)] dark:bg-white/15 dark:text-[#f5f5f7]"
                      : "text-[#6e6e73] hover:bg-white/60 hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:bg-white/10 dark:hover:text-[#f5f5f7]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            {visibleTasks.length === 0 ? (
              <div className="rounded-[1.75rem] border border-dashed border-black/10 bg-[#f5f5f7]/80 px-6 py-12 text-center text-base text-[#86868b] transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-[#a1a1a6]">
                {emptyMessage}
              </div>
            ) : (
              <ul className="space-y-3">
                {visibleTasks.map((item) => (
                  <li
                    key={item.id}
                    className="task-item flex items-center gap-4 rounded-[1.75rem] border border-black/5 bg-white/85 px-5 py-4 text-base font-medium text-[#1d1d1f] shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)] sm:px-6 sm:py-5 sm:text-lg dark:border-white/10 dark:bg-white/[0.09] dark:text-[#f5f5f7] dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(item.id)}
                      aria-label={
                        item.completed ? "标记为未完成" : "标记为已完成"
                      }
                      aria-pressed={item.completed}
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0071e3]/20 sm:size-8 ${
                        item.completed
                          ? "border-[#0071e3] bg-[#0071e3] text-white shadow-[0_8px_18px_rgba(0,113,227,0.28)]"
                          : "border-black/15 bg-white/70 text-transparent hover:border-[#0071e3]/50 dark:border-white/20 dark:bg-white/10"
                      }`}
                    >
                      <span className="text-sm font-bold leading-none">✓</span>
                    </button>
                    <span
                      className={`min-w-0 flex-1 transition-all duration-300 ${
                        item.completed
                          ? "text-[#86868b] line-through decoration-[#86868b]/70 decoration-2 dark:text-[#a1a1a6]"
                          : "text-[#1d1d1f] dark:text-[#f5f5f7]"
                      }`}
                    >
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
