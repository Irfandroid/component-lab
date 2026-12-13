import { ArrowLeft, Check, Minus, Plus, Warning, Play, Stop } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTitle } from "../lib/useTitle";

const sizes = [
  { value: "small", label: "Small", className: "text-sm" },
  { value: "medium", label: "Medium", className: "text-base" },
  { value: "large", label: "Large", className: "text-lg" },
] as const;

type Size = (typeof sizes)[number]["value"];

type AnswerState = "idle" | "loading" | "streaming" | "done" | "error";

const answer =
  "Keep the question visible, reserve the answer block, and stream into one place. Show sources after the text so the reader can check the claim. If the request fails, keep the question and offer a retry instead of clearing the panel.";
const answerWords = answer.split(" ");

const sources = [
  { label: "web.dev, Cumulative Layout Shift", href: "https://web.dev/articles/cls" },
  {
    label: "MDN, prefers-reduced-motion",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
  },
];

export function Komponen() {
  useTitle("Component Lab - Muhamad Irfan Afriyansyah");
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [notify, setNotify] = useState(true);
  const [size, setSize] = useState<Size>("medium");
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [visibleWords, setVisibleWords] = useState(0);
  const [forceError, setForceError] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (answerState === "loading") {
      const timer = window.setTimeout(() => {
        setAnswerState(forceError ? "error" : "streaming");
      }, 700);
      return () => window.clearTimeout(timer);
    }

    if (answerState === "streaming") {
      const timer = window.setInterval(() => {
        setVisibleWords((value) => Math.min(value + 1, answerWords.length));
      }, 55);
      return () => window.clearInterval(timer);
    }
  }, [answerState, forceError]);

  useEffect(() => {
    if (answerState === "streaming" && visibleWords >= answerWords.length) {
      setAnswerState("done");
    }
  }, [answerState, visibleWords]);

  const runAnswer = () => {
    setVisibleWords(0);
    setStopped(false);
    setAnswerState("loading");
  };

  const stopAnswer = () => {
    setStopped(true);
    setAnswerState("done");
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setError(valid ? "" : "Enter a valid email address.");
    setSent(valid);
  };

  const sample = sizes.find((item) => item.value === size)!;

  return (
    <main className="shell py-8 md:py-12">
      <Link to="https://irfandroid.github.io/#work" className="inline-flex items-center gap-2 text-sm text-ink link-quiet">
        <ArrowLeft size={14} weight="regular" />
        Back to work
      </Link>

      <header className="mt-8 border-b border-line pb-8 md:mt-10">
        <p className="meta">Live demo</p>
        <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] tracking-[-0.035em]">
          Component Lab
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          The states that usually get skipped: disabled buttons, invalid fields, switches,
          segmented controls, and a streaming answer. Everything here works and can be used with
          the keyboard.
        </p>
        <p className="meta mt-4">React, TypeScript, CSS</p>
      </header>

      <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-10">
        <section aria-labelledby="buttons">
          <h2 id="buttons" className="font-mono text-[11px] tracking-[0.04em] text-muted">
            Buttons
          </h2>
          <div className="mt-5 border border-line p-6">
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setCount((value) => value + 1)} className="btn btn-primary">
                <Plus size={15} weight="regular" />
                Add
              </button>
              <button
                type="button"
                onClick={() => setCount((value) => Math.max(0, value - 1))}
                disabled={count === 0}
                className="btn btn-secondary disabled:cursor-not-allowed disabled:border-line disabled:text-muted disabled:opacity-60"
              >
                <Minus size={15} weight="regular" />
                Remove
              </button>
            </div>
            <p className="meta mt-5" aria-live="polite">
              Count: {count}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Remove is disabled at zero. Every button has hover, active, and focus states.
            </p>
          </div>
        </section>

        <section aria-labelledby="field">
          <h2 id="field" className="font-mono text-[11px] tracking-[0.04em] text-muted">
            Email field
          </h2>
          <div className="mt-5 border border-line p-6">
            <form onSubmit={submit} noValidate>
              <label htmlFor="email-demo" className="block text-sm">
                Email
              </label>
              <input
                id="email-demo"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSent(false);
                }}
                aria-invalid={Boolean(error)}
                aria-describedby="email-help email-error"
                placeholder="name@example.com"
                className={`mt-2 h-11 w-full border bg-transparent px-3 text-sm placeholder:text-muted ${
                  error ? "border-danger" : "border-line-strong"
                }`}
              />
              <p id="email-help" className="mt-2 text-xs text-muted">
                Used to reply to your message.
              </p>
              {error ? (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-2 flex items-center gap-1.5 text-xs text-danger"
                >
                  <Warning size={13} weight="regular" />
                  {error}
                </p>
              ) : null}
              {sent ? (
                <p role="status" className="mt-2 flex items-center gap-1.5 text-xs text-success">
                  <Check size={13} weight="regular" />
                  Looks good. Ready to send.
                </p>
              ) : null}
              <button type="submit" className="btn btn-secondary mt-5">
                Check email
              </button>
            </form>
          </div>
        </section>

        <section aria-labelledby="controls">
          <h2 id="controls" className="font-mono text-[11px] tracking-[0.04em] text-muted">
            Controls
          </h2>
          <div className="mt-5 border border-line p-6">
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="text-sm">Digest notifications</p>
                <p className="mt-1 text-xs text-muted">One email per day, no reminders.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="meta" aria-hidden>
                  {notify ? "on" : "off"}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={notify}
                  aria-label="Digest notifications"
                  onClick={() => setNotify((value) => !value)}
                  className="flex h-11 w-12 shrink-0 items-center justify-center"
                >
                  <span
                    aria-hidden
                    className={`flex h-6 w-11 items-center border p-1 transition-colors duration-150 ease-out ${
                      notify ? "border-accent bg-accent" : "border-line-strong bg-transparent"
                    }`}
                  >
                    <span
                      className={`h-4 w-4 transition-transform duration-200 ease-out ${
                        notify ? "translate-x-5 bg-paper" : "translate-x-0 bg-muted"
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-7 border-t border-line pt-6">
              <p id="size-label" className="text-sm">
                Text size
              </p>
              <div role="group" aria-labelledby="size-label" className="mt-3 flex">
                {sizes.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={size === option.value}
                    onClick={() => setSize(option.value)}
                    className={`h-11 border px-3 text-sm transition-colors duration-150 ease-out ${
                      size === option.value
                        ? "border-ink bg-ink text-paper"
                        : "border-line-strong text-ink hover:border-ink"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className={`mt-4 max-w-[42ch] leading-relaxed text-muted ${sample.className}`}>
                A good interface leaves one primary action on every screen.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="notes">
          <h2 id="notes" className="font-mono text-[11px] tracking-[0.04em] text-muted">
            Notes
          </h2>
          <div className="mt-5 border-t border-line pt-4">
            <ul className="space-y-3 text-sm leading-relaxed text-muted">
              <li>Labels sit above inputs, never inside a placeholder.</li>
              <li>Errors use text and an icon, not color alone.</li>
              <li>Every control has an accessible name and a readable state.</li>
              <li>Touch targets are at least 44px, and the page works with Tab.</li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="answer" className="md:col-span-2">
          <h2 id="answer" className="font-mono text-[11px] tracking-[0.04em] text-muted">
            Answer panel
          </h2>
          <div className="mt-5 grid gap-6 border border-line p-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="meta">Interface study, sample answer</p>
              <p className="mt-2 text-sm leading-relaxed">
                How should a streaming answer behave?
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {answerState === "idle" || answerState === "done" ? (
                  <button type="button" onClick={runAnswer} className="btn btn-primary">
                    <Play size={15} weight="regular" />
                    Run sample
                  </button>
                ) : null}
                {answerState === "loading" || answerState === "streaming" ? (
                  <button
                    type="button"
                    onClick={stopAnswer}
                    className="btn btn-secondary"
                  >
                    <Stop size={15} weight="regular" />
                    Stop
                  </button>
                ) : null}
                <label className="flex h-11 items-center gap-2 text-xs text-muted">
                  <input
                    type="checkbox"
                    checked={forceError}
                    onChange={(event) => setForceError(event.target.checked)}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  Simulate error
                </label>
              </div>
              <p className="mt-4 max-w-[40ch] text-xs leading-relaxed text-muted">
                Not a live model. The panel only demonstrates loading, streaming, done, and error
                states.
              </p>
            </div>

            <div className="md:col-span-8 md:border-l md:border-line md:pl-6">
              <div
                className="min-h-[190px]"
                aria-live="polite"
                aria-busy={answerState === "loading" || answerState === "streaming"}
              >
                {answerState === "idle" ? (
                  <p className="text-sm text-muted">Run the sample to see the states.</p>
                ) : null}

                {answerState === "loading" ? (
                  <div>
                    <p className="meta">Thinking</p>
                    <div className="mt-4 h-3 w-3/4 bg-line" />
                    <div className="mt-2 h-3 w-full bg-line" />
                    <div className="mt-2 h-3 w-2/3 bg-line" />
                  </div>
                ) : null}

                {answerState === "streaming" || answerState === "done" ? (
                  <div>
                    <p className="text-sm leading-relaxed">
                      {answerWords.slice(0, visibleWords).join(" ")}
                      {answerState === "streaming" ? (
                        <span
                          aria-hidden
                          className="ml-1 inline-block h-4 w-[2px] translate-y-[3px] bg-accent"
                        />
                      ) : null}
                    </p>
                    {stopped && answerState === "done" ? (
                      <p className="meta mt-3">Stopped early</p>
                    ) : null}
                  </div>
                ) : null}

                {answerState === "error" ? (
                  <div role="alert">
                    <p className="flex items-center gap-2 text-sm text-danger">
                      <Warning size={14} weight="regular" />
                      The request failed. The question is still here.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForceError(false);
                        runAnswer();
                      }}
                      className="btn btn-secondary mt-4"
                    >
                      Try again
                    </button>
                  </div>
                ) : null}
              </div>

              <div className="mt-4 min-h-[64px] border-t border-line pt-3">
                {answerState === "done" && !stopped ? (
                  <ul className="space-y-1.5 text-xs">
                    {sources.map((source) => (
                      <li key={source.href}>
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noreferrer"
                          className="link-quiet"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="meta">Sources appear after the stream ends.</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
