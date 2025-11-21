"use client";

import { useEffect, useMemo, useState } from "react";
import { buildMessageBatch, messageCategories } from "@/lib/messages";

const MAX_MESSAGES = 3;

const defaultSelected = messageCategories.map((category) => category.id);

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState(defaultSelected);
  const [messageCount, setMessageCount] = useState(MAX_MESSAGES);
  const [messages, setMessages] = useState(() =>
    buildMessageBatch({
      categories: messageCategories,
      selectedCategoryIds: defaultSelected,
      count: MAX_MESSAGES,
    })
  );
  const [copiedId, setCopiedId] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setCopiedId(null);
      setCopiedAll(false);
    }, 2200);
    return () => clearTimeout(timeout);
  }, [copiedId, copiedAll]);

  const activeCategories = useMemo(
    () =>
      messageCategories.filter((category) =>
        selectedCategories.includes(category.id)
      ),
    [selectedCategories]
  );

  const categorySummary =
    activeCategories.length === messageCategories.length
      ? "All categories active"
      : activeCategories.map((category) => category.title).join(" · ");

  const regenerate = () => {
    const nextMessages = buildMessageBatch({
      categories: messageCategories,
      selectedCategoryIds: selectedCategories,
      count: messageCount,
      timeSeed: Date.now(),
    });
    setMessages(nextMessages);
  };

  const toggleCategory = (id) => {
    setSelectedCategories((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedId(id);
    } catch (error) {
      console.error("Clipboard copy failed:", error);
    }
  };

  const handleCopyAll = async () => {
    const combined = messages.map((message) => message.text).join("\n");
    try {
      await navigator.clipboard?.writeText(combined);
      setCopiedAll(true);
    } catch (error) {
      console.error("Clipboard copy failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_#f97316_0,_transparent_55%)] opacity-80" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 pb-20 pt-16 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-3xl flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-amber-200">
              ShaktiFlow Motivator
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Ignite disciplined yogic energy for your community every single
              day.
            </h1>
            <p className="text-base text-white/70 sm:text-lg">
              Curated short-form drops (10-20 words) blending fitness grit with
              yogic stillness. Ready to post on Telegram, WhatsApp, Arattai, or
              Twitter without edits.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-sm text-white/80 backdrop-blur">
            <p className="font-medium text-white">
              Daily cadence: {messageCount} messages
            </p>
            <p>{categorySummary || "Select at least one category below"}</p>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr,_0.8fr]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/5 p-6 backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-white">
                  Message Studio
                </h2>
                <button
                  type="button"
                  onClick={regenerate}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-amber-200"
                >
                  <RefreshIcon className="h-4 w-4" />
                  Generate Fresh Set
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 text-sm text-white/70 sm:text-base">
                <label className="flex flex-col gap-1 font-medium text-white">
                  Daily message count
                  <input
                    type="range"
                    min={1}
                    max={MAX_MESSAGES}
                    value={messageCount}
                    onChange={(event) =>
                      setMessageCount(Number(event.target.value))
                    }
                    onMouseUp={regenerate}
                    onTouchEnd={regenerate}
                    className="mt-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-amber-300"
                  />
                  <span className="text-xs font-normal uppercase tracking-[0.3em] text-amber-200">
                    {messageCount} ready-to-send{" "}
                    {messageCount === 1 ? "drop" : "drops"}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={handleCopyAll}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
                >
                  {copiedAll ? (
                    <>
                      <CheckIcon className="h-4 w-4 text-emerald-300" />
                      Copied All
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-4 w-4" />
                      Copy All
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-4">
              {messages.slice(0, messageCount).map((message) => {
                const category = messageCategories.find(
                  (item) => item.id === message.categoryId
                );
                return (
                  <article
                    key={message.uid}
                    className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur"
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 opacity-20 blur-3xl ${category?.accent || ""}`}
                    />
                    <div className="relative flex flex-col gap-4">
                      <header className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.35em] text-white/65">
                            {category?.title ?? "ShaktiFlow"}
                          </p>
                          <p className="text-sm text-white/60">
                            {category?.tagline}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(message.text, message.uid)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/40 hover:bg-white/20"
                        >
                          {copiedId === message.uid ? (
                            <>
                              <CheckIcon className="h-3.5 w-3.5 text-emerald-300" />
                              Copied
                            </>
                          ) : (
                            <>
                              <CopyIcon className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </header>
                      <p className="text-lg font-medium leading-relaxed text-white sm:text-xl">
                        {message.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="flex flex-col gap-6 rounded-2xl border border-white/20 bg-white/5 p-6 backdrop-blur">
            <header className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-white">
                Select Categories
              </h2>
              <p className="text-sm text-white/60">
                Pick the tones you need today. Leave all selected for a balanced
                trio.
              </p>
            </header>
            <div className="flex flex-col gap-3">
              {messageCategories.map((category) => {
                const isActive = selectedCategories.includes(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition ${
                      isActive
                        ? "border-white/60 bg-white/20 text-white"
                        : "border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <div className="flex flex-col gap-1 text-left">
                      <span className="text-sm font-semibold">
                        {category.title}
                      </span>
                      <span className="text-xs text-white/60">
                        {category.tagline}
                      </span>
                    </div>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide transition ${
                        isActive
                          ? "bg-white text-neutral-900"
                          : "border border-white/20"
                      }`}
                    >
                      {isActive ? "On" : "Off"}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-xs text-white/70">
              <p className="font-semibold text-white">
                Pro Tip • Share Flow
              </p>
              <p className="mt-2">
                Pair a fiery fitness drop with a grounding yogic sutra and one
                affirmation. Forward as-is to maintain the community rhythm set
                by Sheryl.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

function CopyIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="6" width="11" height="11" rx="2" />
      <path d="M4 14V5.5A1.5 1.5 0 0 1 5.5 4H14" />
    </svg>
  );
}

function CheckIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 11.5 8 15l7.5-10" />
    </svg>
  );
}

function RefreshIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 7.5a6.5 6.5 0 0 1 11-2l2 2" />
      <path d="M16.5 12.5a6.5 6.5 0 0 1-11 2l-2-2" />
      <path d="M16.5 7.5V4h-3.5" />
      <path d="M3.5 12.5V16h3.5" />
    </svg>
  );
}
