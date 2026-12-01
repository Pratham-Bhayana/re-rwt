"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { useSectionReveal } from "@/hooks/useSectionReveal";

const callDetails = [
  "A risk-free session to understand your business needs",
  "Walk through goals, challenges, and opportunities",
  "See how we approach web, software, and AI projects",
  "Get clear answers — no pressure, just clarity",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const TIME_SLOTS_12H = [
  "9:00am",
  "9:30am",
  "10:00am",
  "10:30am",
  "11:00am",
  "11:30am",
  "12:00pm",
  "12:30pm",
  "1:00pm",
  "1:30pm",
  "2:00pm",
  "2:30pm",
  "3:00pm",
  "3:30pm",
  "4:00pm",
  "4:30pm",
  "5:00pm",
];

const TIME_SLOTS_24H = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const IST_TZ = "Asia/Kolkata";

function formatMonthYear(date: Date) {
  return date.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: IST_TZ,
  });
}

function formatSelectedDate(date: Date) {
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: IST_TZ,
  });
}

function formatSelectedDateLong(date: Date) {
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: IST_TZ,
  });
}

function isWeekday(date: Date) {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

function isDateAvailable(date: Date, today: Date) {
  const normalized = startOfDay(date);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 60);
  return (
    isWeekday(normalized) &&
    normalized >= startOfDay(today) &&
    normalized <= maxDate
  );
}

function buildCalendarDays(viewMonth: Date) {
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days: (Date | null)[] = [];

  for (let i = 0; i < firstDay.getDay(); i += 1) {
    days.push(null);
  }

  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    days.push(new Date(year, month, day));
  }

  return days;
}

export default function ContactSection() {
  const { ref: sectionRef, revealed } = useSectionReveal();
  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [use24Hour, setUse24Hour] = useState(false);
  const [step, setStep] = useState<"schedule" | "details">("schedule");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const calendarDays = useMemo(() => buildCalendarDays(viewMonth), [viewMonth]);
  const timeSlots = use24Hour ? TIME_SLOTS_24H : TIME_SLOTS_12H;

  function goToPreviousMonth() {
    setViewMonth(
      (current) => new Date(current.getFullYear(), current.getMonth() - 1, 1),
    );
  }

  function goToNextMonth() {
    setViewMonth(
      (current) => new Date(current.getFullYear(), current.getMonth() + 1, 1),
    );
  }

  function handleDateSelect(date: Date) {
    if (!isDateAvailable(date, today)) return;
    setSelectedDate(date);
    setSelectedTime(null);
    setStep("schedule");
  }

  function handleTimeSelect(time: string) {
    setSelectedTime(time);
    setStep("details");
  }

  function handleBack() {
    setStep("schedule");
    setSelectedTime(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`contact-section scroll-mt-[82px] bg-white py-20 md:py-24 lg:py-28${revealed ? " contact-section--revealed" : ""}`}
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 md:px-8 lg:px-10">
        <div className="contact-header mb-10 text-center md:mb-12">
          <h2
            id="contact-heading"
            className="contact-reveal contact-reveal-title text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-foreground"
          >
            Make your first step the right one
          </h2>
          <p className="contact-reveal contact-reveal-subtitle mt-3 text-[17px] leading-[1.6] text-[#656565]">
            Book a free 30-min. consultation
          </p>
        </div>

        <div className="contact-booking-card contact-reveal contact-reveal-card mx-auto w-full max-w-[1100px] overflow-hidden rounded-[20px] border border-[#e8e8e8] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
          {step === "schedule" ? (
            <div className="contact-schedule-grid grid grid-cols-1 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)_minmax(0,220px)]">
              <aside className="contact-reveal contact-reveal-col contact-reveal-col-left border-b border-[#ececec] bg-[#fafafa] p-6 lg:border-r lg:border-b-0 lg:p-7">
                <div className="flex items-center gap-3">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face"
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <p className="text-[14px] font-medium text-foreground">
                    RWT Team
                  </p>
                </div>
                <h3 className="mt-5 text-[1.35rem] font-medium tracking-[-0.02em] text-foreground">
                  Discovery Call
                </h3>
                <ul className="mt-4 list-disc space-y-2 pl-4">
                  {callDetails.map((detail) => (
                    <li
                      key={detail}
                      className="text-[13px] leading-[1.55] text-[#5a5a5a]"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 space-y-2.5 text-[13px] text-[#5a5a5a]">
                  <p>⏱ 30m</p>
                  <p>📹 Google Meet</p>
                  <p>🌐 India Standard Time (IST)</p>
                </div>
              </aside>

              <div className="contact-reveal contact-reveal-col contact-reveal-col-center border-b border-[#ececec] p-5 md:p-6 lg:border-r lg:border-b-0">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-[15px] font-medium text-foreground">
                    {formatMonthYear(viewMonth)}
                  </h4>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={goToPreviousMonth}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e5e5e5] text-[#666] transition-colors hover:bg-[#f5f5f5]"
                      aria-label="Previous month"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={goToNextMonth}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e5e5e5] text-[#666] transition-colors hover:bg-[#f5f5f5]"
                      aria-label="Next month"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {WEEKDAYS.map((day) => (
                    <div
                      key={day}
                      className="pb-1 text-center text-[11px] font-medium text-[#999]"
                    >
                      {day}
                    </div>
                  ))}
                  {calendarDays.map((date, index) => {
                    if (!date) {
                      return <div key={`empty-${index}`} />;
                    }

                    const available = isDateAvailable(date, today);
                    const selected =
                      selectedDate !== null && isSameDay(date, selectedDate);

                    return (
                      <button
                        key={date.toISOString()}
                        type="button"
                        disabled={!available}
                        onClick={() => handleDateSelect(date)}
                        className={`relative flex h-10 items-center justify-center rounded-lg text-[13px] font-medium transition-colors ${
                          selected
                            ? "bg-[#ff6149] text-white"
                            : available
                              ? "bg-[#f3f3f3] text-foreground hover:bg-[#ebebeb]"
                              : "cursor-not-allowed text-[#ccc]"
                        }`}
                      >
                        {date.getDate()}
                        {selected ? (
                          <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-white" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="contact-reveal contact-reveal-col contact-reveal-col-right p-5 md:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-[15px] font-medium text-foreground">
                    {selectedDate
                      ? formatSelectedDate(selectedDate)
                      : "Select a date"}
                  </h4>
                  <div className="flex overflow-hidden rounded-md border border-[#e5e5e5] text-[11px]">
                    <button
                      type="button"
                      onClick={() => setUse24Hour(false)}
                      className={`px-2 py-1 transition-colors ${
                        !use24Hour
                          ? "bg-[#f0f0f0] font-medium text-foreground"
                          : "text-[#888]"
                      }`}
                    >
                      12h
                    </button>
                    <button
                      type="button"
                      onClick={() => setUse24Hour(true)}
                      className={`px-2 py-1 transition-colors ${
                        use24Hour
                          ? "bg-[#f0f0f0] font-medium text-foreground"
                          : "text-[#888]"
                      }`}
                    >
                      24h
                    </button>
                  </div>
                </div>

                {selectedDate ? (
                  <div className="flex max-h-[320px] flex-col gap-2 overflow-y-auto pr-1">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeSelect(time)}
                        className="w-full rounded-lg border border-[#e5e5e5] bg-white px-3 py-2.5 text-left text-[13px] font-medium text-foreground transition-colors hover:border-[#ff6149] hover:text-[#ff6149]"
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[13px] leading-[1.6] text-[#999]">
                    Pick a date to see available times.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <aside className="border-b border-[#ececec] bg-[#fafafa] p-7 md:border-r md:border-b-0 md:p-8">
                <div className="flex items-center gap-3.5">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face"
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[15px] font-medium text-foreground">
                      RWT Team
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#656565]">
                      Discovery Call
                    </p>
                  </div>
                </div>

                {selectedDate && selectedTime ? (
                  <div className="mt-6 space-y-3 border-t border-[#e0e0e0] pt-5 text-[14px]">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8a8a8a]">Date</span>
                      <span className="text-right font-medium text-foreground">
                        {formatSelectedDateLong(selectedDate)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8a8a8a]">Time</span>
                      <span className="font-medium text-foreground">
                        {selectedTime}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8a8a8a]">Duration</span>
                      <span className="font-medium text-foreground">30m</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8a8a8a]">Platform</span>
                      <span className="font-medium text-foreground">
                        Google Meet
                      </span>
                    </div>
                  </div>
                ) : null}
              </aside>

              <form
                className="flex flex-col gap-5 p-7 md:p-8"
                onSubmit={handleSubmit}
              >
                <label className="flex flex-col gap-2">
                  <span className="text-[14px] font-medium text-foreground">
                    Your name <span className="text-[#ff6149]">*</span>
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-[10px] border border-[#e0e0e0] bg-white px-3.5 py-3 text-[14px] text-foreground outline-none transition-colors placeholder:text-[#ababab] focus:border-[#b8b8b8]"
                    placeholder="John Smith"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[14px] font-medium text-foreground">
                    Email address <span className="text-[#ff6149]">*</span>
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-[10px] border border-[#e0e0e0] bg-white px-3.5 py-3 text-[14px] text-foreground outline-none transition-colors placeholder:text-[#ababab] focus:border-[#b8b8b8]"
                    placeholder="you@company.com"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[14px] font-medium text-foreground">
                    Additional notes
                  </span>
                  <textarea
                    name="notes"
                    rows={5}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="min-h-[8.5rem] w-full resize-y rounded-[10px] border border-[#e0e0e0] bg-white px-3.5 py-3 text-[14px] leading-[1.5] text-foreground outline-none transition-colors placeholder:text-[#ababab] focus:border-[#b8b8b8]"
                    placeholder="Tell us about your project, goals, or timeline..."
                  />
                </label>

                <div className="mt-2 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="text-[14px] font-medium text-[#666] transition-colors hover:text-foreground"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="rounded-[10px] bg-[#ff6149] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#e8563f]"
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
