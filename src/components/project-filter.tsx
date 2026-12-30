"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { reducedMotion } from "@/lib/reduced-motion";
import { EASE_OUT, springTiming } from "@/lib/spring";

type Kind = "tech" | "activity";
/** `missing`: the address asked for a filter this page does not offer */
type Status =
  { kind: Kind; slug: string; label: string; n: number } | "missing" | null;

/** A filter link's key: "tech:react" (`a[data-tech]`) or "activity:kweb" (`a[data-activity]`). */
const keyOf = (a: HTMLElement) =>
  a.dataset.tech ? `tech:${a.dataset.tech}` : `activity:${a.dataset.activity}`;
const parse = (key: string) => {
  const i = key.indexOf(":");
  return [key.slice(0, i) as Kind, key.slice(i + 1)] as const;
};
const PLACEHOLDER = /\{(?:tech|activity)\}/;

const LEAVE = "filter-leave";
const opacityOf = (li: HTMLElement) => getComputedStyle(li).opacity;
const settle = (li: HTMLElement) =>
  li.getAnimations().forEach((a) => a.cancel());
const leave = (li: HTMLElement) => {
  const a = li.animate(
    { opacity: [opacityOf(li), "0"], scale: ["1", "0.97"] },
    { duration: 160, easing: "ease-in", fill: "forwards" },
  );
  a.id = LEAVE;
  return a.finished.catch(() => {}); // cancelled: the card stays after all
};
/** a card the previous click was fading out, but the new one keeps */
const comeBack = (li: HTMLElement) => {
  const fades = li.getAnimations().filter((a) => a.id === LEAVE);
  if (!fades.length) return;
  const from = opacityOf(li);
  fades.forEach((a) => a.cancel());
  li.animate({ opacity: [from, "1"] }, { duration: 160, easing: EASE_OUT });
};
const glide = (li: HTMLElement, old: DOMRect) => {
  const now = li.getBoundingClientRect();
  const x = old.left - now.left;
  const y = old.top - now.top;
  if (x || y)
    li.animate(
      { translate: [`${x}px ${y}px`, "0px 0px"] },
      springTiming(380, 34),
    );
};
const arrive = (li: HTMLElement, delay: number) =>
  li.animate(
    { opacity: ["0", "1"], translate: ["0px 16px", "0px 0px"] },
    { duration: 300, delay, easing: EASE_OUT, fill: "backwards" },
  );

/**
 * Project filter for a list, by tech or by activity (one at a time). Filter nodes are real links
 * (`a[data-tech]`, `a[data-activity]`; no-JS fallback: the project list page); with JS this filters
 * entries (`[data-project]` by `data-techs` / `data-activities`) in place, marks matching tech chips
 * (`[data-node]`), keeps `?tech=` or `?activity=` in the URL and announces the result.
 * `listHref` (home only): where to send the visitor when none of the shown entries match.
 */
export function FilterBar({
  template,
  activityTemplate = template,
  clearLabel,
  clearedMessage,
  noneMessage,
  noneLink,
  missingMessage,
  listHref,
}: {
  template: string;
  /** status line for an activity filter ("{activity}에서 만든 프로젝트") */
  activityTemplate?: string;
  clearLabel: string;
  clearedMessage: string;
  noneMessage: string;
  noneLink: string;
  /** shown when the address names a filter this page does not offer */
  missingMessage: string;
  listHref?: string;
}) {
  const [status, setStatus] = useState<Status>(null);
  const current = useRef<string | null>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const tpl = (kind: Kind) =>
    kind === "activity" ? activityTemplate : template;

  useEffect(() => {
    const links = [
      ...document.querySelectorAll<HTMLAnchorElement>(
        "a[data-tech], a[data-activity]",
      ),
    ];
    const entries = [
      ...document.querySelectorAll<HTMLElement>("[data-project]"),
    ];
    const region = document.querySelector("[data-status]");
    const say = (msg: string) => {
      if (!region) return;
      region.textContent = "";
      requestAnimationFrame(() => (region.textContent = msg));
    };
    const shown = (li: HTMLElement) => li.dataset.show !== "false";
    const hits = (li: HTMLElement, key: string | null) => {
      if (!key) return true;
      const [kind, slug] = parse(key);
      const of = kind === "tech" ? li.dataset.techs : li.dataset.activities;
      return (of ?? "").split(" ").includes(slug);
    };
    // the choice shows on the pressed node at once; the list follows
    const select = (key: string | null) => {
      current.current = key;
      links.forEach((a) =>
        a.setAttribute("aria-current", String(keyOf(a) === key)),
      );
    };
    let turn = 0;
    /**
     * Cards that stay glide from their old spot to the new one (FLIP), leaving cards fade out
     * first, arriving ones rise in. Without motion the list just switches. Browser animations
     * (not inline styles) carry all of it, so a card is back to normal the moment one ends or is
     * cancelled. A newer click takes over: resolves false for the one it replaced.
     */
    const change = async (key: string | null, announce: boolean) => {
      const mine = ++turn;
      const was = current.current;
      select(key);
      if (!reducedMotion()) {
        const visible = entries.filter(shown);
        visible.filter((li) => hits(li, key)).forEach(comeBack);
        await Promise.all(
          visible.filter((li) => !hits(li, key)).map((li) => leave(li)),
        );
        if (mine !== turn) return false;
      }
      const before = new Map(
        entries.filter(shown).map((li) => [li, li.getBoundingClientRect()]),
      );
      flushSync(() => apply(key, was, announce));
      entries.forEach(settle);
      if (reducedMotion()) return true;
      const now = entries.filter(shown);
      const arriving = now.filter((li) => !before.has(li));
      for (const li of now) {
        const old = before.get(li);
        if (old) glide(li, old);
      }
      const step = Math.min(40, 100 / Math.max(1, arriving.length - 1));
      arriving.forEach((li, i) => arrive(li, step * i));
      return true;
    };
    const apply = (
      key: string | null,
      was: string | null,
      announce: boolean,
      missing = false,
    ) => {
      const [kind, slug] = key ? parse(key) : (["tech", null] as const);
      let n = 0;
      for (const li of entries) {
        const hit = hits(li, key);
        li.setAttribute("data-show", String(hit));
        if (hit) n++;
        li.querySelectorAll<HTMLElement>("[data-node]").forEach((c) =>
          c.setAttribute(
            "data-match",
            String(kind === "tech" && !!slug && c.dataset.node === slug),
          ),
        );
      }
      const url = new URL(location.href);
      url.searchParams.delete("tech");
      url.searchParams.delete("activity");
      if (slug) url.searchParams.set(kind, slug);
      history.replaceState(history.state, "", url);
      const label = links.find((a) => keyOf(a) === key)?.dataset.label ?? "";
      setStatus(slug ? { kind, slug, label, n } : missing ? "missing" : null);
      if (slug && announce)
        say(
          tpl(kind).replace(PLACEHOLDER, label) +
            (n === 0 && listHref ? ` ${noneMessage}` : ""),
        );
      if (!slug && was && announce) say(clearedMessage);
    };
    const onClick = (ev: MouseEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; // new tab: open the static page
      ev.preventDefault();
      const a = ev.currentTarget as HTMLAnchorElement;
      const kbd = ev.detail === 0;
      const next = current.current === keyOf(a) ? null : keyOf(a);
      void change(next, !(kbd && next)).then((done) => {
        if (!done) return;
        // the bar and the new list are in place now: bring them on screen if they are below it, or
        // above it (home: the stack follows the projects). Letting go of a tech never pulls you up.
        const bar = document.querySelector("[data-filter-bar]");
        const list = document.querySelector("[data-project-list]");
        if (
          (list && list.getBoundingClientRect().top > innerHeight - 160) ||
          (bar && next && bar.getBoundingClientRect().top < 0)
        )
          bar?.scrollIntoView({ block: "start" });
        if (kbd && next) textRef.current?.focus({ preventScroll: true });
      });
    };
    links.forEach((a) => a.addEventListener("click", onClick));
    const params = new URLSearchParams(location.search);
    const asked = (["tech", "activity"] as const)
      .filter((kind) => params.get(kind))
      .map((kind) => `${kind}:${params.get(kind)}`);
    const known = asked.find((key) => links.some((a) => keyOf(a) === key));
    if (known) {
      select(known);
      apply(known, null, false);
    } else if (asked.length) {
      apply(null, null, false, true); // also drops the dead filter from the address
      say(missingMessage);
    }
    const onClear = (ev: Event) => {
      const was = links.find((a) => keyOf(a) === current.current);
      const kbd = (ev as CustomEvent<boolean>).detail;
      // keyboard: back to the pressed node, once the full list has pushed it to its place;
      // a click or tap stays at the list it is looking at
      void change(null, true).then(
        (done) => done && was?.focus({ preventScroll: !kbd }),
      );
    };
    window.addEventListener("portfolio:clear-filter", onClear);
    return () => {
      links.forEach((a) => a.removeEventListener("click", onClick));
      window.removeEventListener("portfolio:clear-filter", onClear);
    };
    // tpl only reads the two template props, both listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    template,
    activityTemplate,
    clearedMessage,
    noneMessage,
    missingMessage,
    listHref,
  ]);

  // the tech / activity name stays out of auto-translate: split the sentence around it
  const active = status === "missing" ? null : status;
  const [before, after] = (active ? tpl(active.kind) : template).split(
    PLACEHOLDER,
  );
  return (
    <div
      data-filter-bar
      data-show={status ? "true" : "false"}
      className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-node bg-primary-50 px-4 py-2.5 data-[show=false]:hidden"
    >
      <p
        ref={textRef}
        tabIndex={-1}
        className="text-ui font-medium text-primary-700"
      >
        {status === "missing" && missingMessage}
        {active && (
          <>
            {before}
            <span translate="no">{active.label}</span>
            {after}
            {active.n === 0 && listHref && (
              <>
                {" "}
                <span className="font-normal">{noneMessage}</span>{" "}
                <a
                  href={`${listHref}?${active.kind}=${active.slug}`}
                  className="font-semibold underline underline-offset-4 hover:decoration-2 active:text-ink"
                >
                  {noneLink}
                </a>
              </>
            )}
          </>
        )}
      </p>
      {active && (
        <button
          type="button"
          onClick={(ev) =>
            window.dispatchEvent(
              new CustomEvent("portfolio:clear-filter", {
                detail: ev.detail === 0, // pressed with the keyboard
              }),
            )
          }
          className="relative text-ui font-semibold text-primary underline underline-offset-4 after:absolute after:-inset-2 hover:text-primary-700 hover:decoration-2 active:text-ink"
        >
          {clearLabel}
        </button>
      )}
    </div>
  );
}
