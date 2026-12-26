"use client";

import { useState } from "react";
import { dueDetail, statusLabel, type TaskWithStatus } from "@/lib/tasks";
import { markTaskDone } from "@/app/actions";
import { ItemIcon } from "@/components/ItemIcon";

const STATUS_STYLES: Record<TaskWithStatus["status"], { wash: string; badge: string }> = {
  overdue: { wash: "bg-[url(/icons/wash-overdue.webp)]", badge: "bg-red-orange" },
  due_soon: { wash: "bg-[url(/icons/wash-due_soon.webp)]", badge: "bg-amber" },
  on_track: { wash: "bg-[url(/icons/wash-on_track.webp)]", badge: "bg-sage" },
};

export function TaskCard({
  task,
  onSelect,
}: {
  task: TaskWithStatus;
  onSelect: (task: TaskWithStatus) => void;
}) {
  const [pending, setPending] = useState(false);
  const style = STATUS_STYLES[task.status];

  async function handleMarkDone(e: React.MouseEvent) {
    e.stopPropagation();
    setPending(true);
    await markTaskDone(task.id);
    setPending(false);
  }

  return (
    <div
      onClick={() => onSelect(task)}
      className={`w-full flex items-center gap-2.5 bg-card-bg rounded-2xl pl-2 pr-3 py-2.5 border border-[#E9DFD1] text-left cursor-pointer`}
    >
      <span className={`w-[54px] h-[54px] shrink-0 bg-contain ${style.wash} flex items-center justify-center`}>
        <ItemIcon icon={task.item_icon} size={46} />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-bold text-sm text-charcoal truncate">{task.item_name}</span>
        <span className="block text-xs text-charcoal-soft truncate">
          {task.task_name} · {dueDetail(task)}
        </span>
      </span>
      <span className={`px-2.5 py-1 rounded-full text-white text-[11px] font-bold whitespace-nowrap ${style.badge}`}>
        {statusLabel(task)}
      </span>
      <button
        onClick={handleMarkDone}
        disabled={pending}
        aria-label="Mark done"
        className="w-8 h-8 shrink-0 rounded-full bg-cream flex items-center justify-center text-charcoal disabled:opacity-50"
      >
        ✓
      </button>
    </div>
  );
}
