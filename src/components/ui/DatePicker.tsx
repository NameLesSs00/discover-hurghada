"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

interface DatePickerProps {
  id: string;
  label: string;
  required?: boolean;
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  error?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseIso(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

function formatDisplay(iso: string): string {
  const d = parseIso(iso);
  if (!d) return "Select a date";
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function DatePicker({
  id,
  label,
  required,
  value,
  onChange,
  error,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [tomorrowInfo, setTomorrowInfo] = useState<{
    iso: string;
    year: number;
    month: number;
  } | null>(null);
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(11);

  const containerRef = useRef<HTMLDivElement>(null);

  const tomorrowIso = tomorrowInfo?.iso ?? "";
  const minYearMonth = tomorrowInfo
    ? { year: tomorrowInfo.year, month: tomorrowInfo.month }
    : { year: 2026, month: 11 };

  const handleToggle = () => {
    if (!open) {
      const tomorrow = new Date();
      tomorrow.setHours(0, 0, 0, 0);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const nextTomorrow = {
        iso: toIso(tomorrow),
        year: tomorrow.getFullYear(),
        month: tomorrow.getMonth(),
      };
      setTomorrowInfo(nextTomorrow);

      const selected = parseIso(value);
      setViewYear(selected ? selected.getFullYear() : nextTomorrow.year);
      setViewMonth(selected ? selected.getMonth() : nextTomorrow.month);
    }
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape, true);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape, true);
    };
  }, [open]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: ({ iso: string; day: number; disabled: boolean } | null)[] = [];

    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = toIso(new Date(viewYear, viewMonth, day));
      const disabled = tomorrowIso ? iso < tomorrowIso : false;
      cells.push({ iso, day, disabled });
    }
    return cells;
  }, [viewYear, viewMonth, tomorrowIso]);

  const canGoPrev =
    viewYear > minYearMonth.year ||
    (viewYear === minYearMonth.year && viewMonth > minYearMonth.month);

  const goPrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDate = (iso: string) => {
    onChange(iso);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={handleToggle}
        className={`flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition ${
          error
            ? "border-coral-500 bg-coral-50/50"
            : open
              ? "border-sea-500 bg-sea-50 ring-2 ring-sea-500/20"
              : "border-sea-900/10 bg-sea-50/70 hover:border-sea-400/60"
        }`}
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-2xs ${
            error ? "text-coral-500" : "text-sea-600"
          }`}
        >
          <CalendarIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <span className="block text-[11px] font-semibold text-ink-500">
            {label} {required && <span className="text-coral-500">*</span>}
          </span>
          <span
            className={`mt-0.5 block truncate text-xs font-bold ${
              value ? "text-ink-900" : "text-ink-400"
            }`}
          >
            {formatDisplay(value)}
          </span>
        </div>
      </button>

      {error && (
        <p className="mt-1 text-[11px] font-medium text-coral-600">{error}</p>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role="dialog"
            aria-label="Choose trip date"
            className="absolute inset-x-0 z-50 mt-2 w-full rounded-2xl border border-sea-900/10 bg-white p-3 shadow-2xl sm:left-auto sm:right-0 sm:w-[300px] sm:p-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 pb-3">
              <p className="text-sm font-extrabold text-ink-900">
                {MONTHS[viewMonth]} {viewYear}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={!canGoPrev}
                  onClick={goPrevMonth}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-sea-900/10 bg-sand-50 text-ink-900 transition hover:bg-sea-50 hover:text-sea-700 disabled:opacity-35"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={goNextMonth}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-sea-900/10 bg-sand-50 text-ink-900 transition hover:bg-sea-50 hover:text-sea-700"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Weekday labels */}
            <div className="grid grid-cols-7 gap-1 pb-1 text-center">
              {WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="text-[11px] font-bold tracking-wide text-ink-400 uppercase"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarCells.map((cell, i) => {
                if (!cell) return <span key={`empty-${i}`} className="h-8 w-full sm:h-9" />;
                const isSelected = cell.iso === value;
                const isTomorrow = cell.iso === tomorrowIso;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={cell.disabled}
                    onClick={() => selectDate(cell.iso)}
                    className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition sm:h-9 sm:w-9 ${
                      isSelected
                        ? "bg-sea-600 font-bold text-white shadow-sm"
                        : cell.disabled
                          ? "cursor-not-allowed text-ink-300/70 line-through"
                          : isTomorrow
                            ? "border border-sea-400 bg-sea-50 text-sea-800 hover:bg-sea-100"
                            : "text-ink-900 hover:bg-sand-100 hover:text-sea-800"
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            {/* Quick actions footer */}
            <div className="mt-3 flex items-center justify-between border-t border-sea-900/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  if (tomorrowIso) selectDate(tomorrowIso);
                }}
                className="rounded-full bg-sea-50 px-3 py-1 text-xs font-bold text-sea-700 transition hover:bg-sea-100"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-xs font-semibold text-ink-500 transition hover:text-coral-600"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
