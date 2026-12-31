"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CatOnBox, CatParade } from "@/components/Cats";
import { Critter, critterLooks } from "@/components/Critter";
import { MiniMe } from "@/components/MiniMe";
import { news, siteConfig } from "@/data/content";
import {
  findTopic,
  moderatorPokeLines,
  pickLines,
  pokeLines,
  suggestedPosts,
} from "@/data/crowd";

/** Four characters: three from the crowd, then the moderator. */
const looks = critterLooks.slice(0, 4);
const MODERATOR = looks.findIndex((look) => look.badge);

/** Each character tells one piece of news, newest first. */
const stories = news.slice(0, looks.length);

interface Walker {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  /** Time at which the next small step is taken. */
  nextStep: number;
}

interface Post {
  id: number;
  text: string;
  replies: string[];
  cats: boolean;
}

export function CrowdHero() {
  const stageRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const miniMeRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);
  const postRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const activePost = useRef(false);
  const timers = useRef<number[]>([]);
  const skitCount = useRef(0);
  const recentLines = useRef<string[]>([]);

  const [ready, setReady] = useState(false);
  const [suggestionSet, setSuggestionSet] = useState(0);
  const [draft, setDraft] = useState("");
  const [post, setPost] = useState<Post | null>(null);
  const [bubbles, setBubbles] = useState<Record<number, string>>({});

  useEffect(() => {
    const stage = stageRef.current;
    const introNode = introRef.current;
    const composerNode = composerRef.current;
    const miniMeNode = miniMeRef.current;
    if (!stage || !introNode || !composerNode || !miniMeNode) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, active: false };
    let area = { width: 0, size: 0, postY: 0 };
    let miniMe = { x: 0, y: 0 };
    /** Where each character stands while telling news, and around a post. */
    let homes: { x: number; y: number }[] = [];
    let gathering: { x: number; y: number }[] = [];
    let walkers: Walker[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;

    const measure = () => {
      const box = stage.getBoundingClientRect();
      const miniBox = miniMeNode.getBoundingClientRect();
      const top = introNode.getBoundingClientRect().bottom - box.top;
      const bottom = composerNode.getBoundingClientRect().top - box.top - 10;
      const small = box.width < 768;
      const size = small ? 44 : 54;
      const floor = bottom - size / 2;
      const center = box.width / 2;

      area = { width: box.width, size, postY: top + (small ? 28 : 34) };
      miniMe = {
        x: miniBox.left + miniBox.width / 2 - box.left,
        y: miniBox.top + miniBox.height * 0.37 - box.top,
      };
      if (small) {
        // No news here, so they scatter. For a post they form two rows of two.
        const upper = floor - 102;
        homes = [
          { x: box.width * 0.17, y: floor - 78 },
          { x: box.width * 0.4, y: floor - 12 },
          { x: box.width * 0.63, y: floor - 88 },
          { x: box.width * 0.85, y: floor - 22 },
        ];
        gathering = [
          { x: box.width * 0.26, y: upper },
          { x: box.width * 0.74, y: upper },
          { x: box.width * 0.26, y: floor },
          { x: box.width * 0.74, y: floor },
        ];
      } else {
        const row = Math.min(box.width - 40, 1040);
        homes = looks.map((_, i) => ({ x: center + ((i + 0.5) / 4 - 0.5) * row, y: floor }));
        const close = Math.min(row, 980);
        gathering = looks.map((_, i) => ({ x: center + ((i + 0.5) / 4 - 0.5) * close, y: floor }));
      }
      if (postRef.current) postRef.current.style.top = `${area.postY}px`;
      walkers.forEach((w) => {
        w.nextStep = 0;
      });
    };

    const draw = (time: number) => {
      const dt = Math.min((time - last) / 1000 || 0, 0.05);
      last = time;
      const { size, width, postY } = area;
      const half = size / 2;
      const centerX = width / 2;

      walkers.forEach((w, i) => {
        const node = nodes.current[i];
        if (!node) return;

        if (activePost.current) {
          w.targetX = gathering[i].x;
          w.targetY = gathering[i].y;
          w.nextStep = 0;
        } else if (time > w.nextStep) {
          // Shuffle about a little, but stay put long enough to be read.
          w.nextStep = time + 4000 + Math.random() * 6000;
          w.targetX = homes[i].x + (Math.random() - 0.5) * (width < 768 ? 50 : width < 1100 ? 8 : 28);
          w.targetY = homes[i].y;
        }

        if (reduceMotion.matches) {
          w.x = activePost.current ? gathering[i].x : homes[i].x;
          w.y = activePost.current ? gathering[i].y : homes[i].y;
        } else {
          const dx = w.targetX - w.x;
          const dy = w.targetY - w.y;
          const distance = Math.hypot(dx, dy);
          const speed = distance < 2 ? 0 : Math.min(distance > 40 ? 300 : 30, distance * 3);
          const ease = Math.min(dt * 6, 1);
          w.vx += ((dx / (distance || 1)) * speed - w.vx) * ease;
          w.vy += ((dy / (distance || 1)) * speed - w.vy) * ease;
          w.x += w.vx * dt;
          w.y += w.vy * dt;
        }

        const lookX = activePost.current ? centerX : pointer.active ? pointer.x : miniMe.x;
        const lookY = activePost.current ? postY : pointer.active ? pointer.y : miniMe.y;
        const lx = lookX - w.x;
        const ly = lookY - w.y;
        const reach = Math.max(Math.hypot(lx, ly), 30);

        node.style.transform = `translate(${w.x - half}px, ${w.y - half}px)`;
        node.style.setProperty("--look-x", (lx / reach).toFixed(2));
        node.style.setProperty("--look-y", (ly / reach).toFixed(2));
        node.dataset.walking = String(Math.hypot(w.vx, w.vy) > 8);

        // Slide speech bubbles sideways so they never leave the screen.
        const bubble = node.querySelector<HTMLElement>("[data-bubble]");
        if (bubble) {
          const reachX = bubble.offsetWidth / 2 + 10;
          const x = Math.max(reachX, Math.min(width - reachX, w.x));
          bubble.style.marginLeft = `${(x - w.x) * 2}px`;
        }
      });

      // Mini me watches the post, the pointer, or the crowd below.
      const mx = (activePost.current || !pointer.active ? centerX : pointer.x) - miniMe.x;
      const my = (activePost.current || !pointer.active ? postY : pointer.y) - miniMe.y;
      const far = Math.max(Math.hypot(mx, my), 60);
      miniMeNode.style.setProperty("--look-x", (mx / far).toFixed(2));
      miniMeNode.style.setProperty("--look-y", (my / far).toFixed(2));

      frame = visible ? requestAnimationFrame(draw) : 0;
    };

    const onPointer = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.active = true;
    };

    measure();
    walkers = homes.map(({ x, y }) => ({
      x,
      y,
      vx: 0,
      vy: 0,
      targetX: x,
      targetY: y,
      nextStep: 0,
    }));
    setReady(true);
    frame = requestAnimationFrame(draw);

    const resize = new ResizeObserver(measure);
    [stage, introNode, composerNode].forEach((node) => resize.observe(node));
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    seen.observe(stage);
    window.addEventListener("pointermove", onPointer);

    const pending = timers;
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onPointer);
      pending.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const publish = useCallback((text: string) => {
    const topic = findTopic(text);
    const recent = recentLines.current;
    const skits = topic.skits;
    const replies: string[] = skits
      ? skits[skitCount.current % skits.length]
      : [...pickLines(topic.replies, 3, recent), ...pickLines(topic.moderator, 1, recent)];
    if (skits) skitCount.current += 1;
    const reactions = pickLines(topic.reactions, topic.reactions.length, []);

    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    const later = (ms: number, run: () => void) =>
      timers.current.push(window.setTimeout(run, ms));

    activePost.current = true;
    setBubbles({});
    setPost({ id: Date.now(), text, replies, cats: Boolean(topic.cats) });

    // First an emoji, then something to say.
    looks.forEach((_, i) => {
      later(350 + i * 150, () =>
        setBubbles((b) => ({ ...b, [i]: reactions[i % reactions.length] }))
      );
      later(1500 + i * (skits ? 1300 : 800), () => setBubbles((b) => ({ ...b, [i]: replies[i] })));
    });
    later(skits ? 13000 : 9500, () => {
      activePost.current = false;
      setPost(null);
      setBubbles({});
    });
  }, []);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    publish(text);
    setDraft("");
  };

  const poke = (i: number) => {
    if (activePost.current) return;
    const lines = i === MODERATOR ? moderatorPokeLines : pokeLines;
    setBubbles({ [i]: pickLines(lines, 1, recentLines.current)[0] });
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [window.setTimeout(() => setBubbles({}), 3500)];
  };

  const pill =
    "rounded-full bg-white/80 px-4 py-1.5 font-body text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white";
  const bubble =
    "animate-pop-in w-max shrink-0 rounded-2xl bg-white px-3 py-1.5 text-center font-body text-xs text-ink shadow-[0_4px_14px_rgba(156,63,92,0.14)] max-w-[10.75rem] md:max-w-[min(13.5rem,21vw)] md:text-sm";

  return (
    <section
      ref={stageRef}
      className="relative isolate flex flex-col items-center overflow-hidden bg-[linear-gradient(160deg,var(--color-blush-300)_0%,var(--color-blush-200)_40%,var(--color-butter-300)_100%)] px-4 pb-6 pt-20 md:pt-22"
    >
      <div
        ref={introRef}
        className="relative z-20 flex w-fit max-w-full flex-col items-center gap-2 md:flex-row md:items-end md:gap-7"
      >
        {/* Mini me, saying where I am right now (edit `currently` in content.ts) */}
        <div className="order-2 mt-3 flex items-center gap-4 md:order-1 md:mt-0 md:w-44 md:shrink-0 md:flex-col md:gap-2.5">
          <a
            href="#current"
            className="speech-bubble animate-pop-in order-2 max-w-[13rem] rounded-2xl bg-white px-4 py-2 text-left font-display text-base font-semibold leading-snug text-ink transition-colors hover:text-accent md:order-1 md:max-w-none md:text-center"
          >
            {siteConfig.currently}
          </a>
          <div ref={miniMeRef} className="order-1 w-20 shrink-0 md:order-2 md:w-24">
            <MiniMe className="block w-full" />
          </div>
        </div>

        <div className="order-1 text-center md:order-2 md:pb-1 md:text-left">
          <h1 className="whitespace-nowrap font-display text-[clamp(2.75rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.03em] text-ink">
            hi, I&rsquo;m {siteConfig.name}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-balance font-body text-sm text-ink md:mx-0 md:mt-3 md:text-base">
            I research how to build better online social spaces, sometimes by
            filling them with AI agents. Master&rsquo;s student at KAIST, South Korea.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 md:mt-4 md:justify-start">
            <a href="#publications" className={pill}>
              Papers
            </a>
            <Link href="/about" className={pill}>
              About me
            </Link>
          </div>
        </div>
      </div>

      {/* The same news as the speech bubbles, for screen readers */}
      <ul className="sr-only" aria-label="News, newest first">
        {stories.map((story) => (
          <li key={story.say}>{[story.say, story.when].filter(Boolean).join(", ")}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
      >
        {looks.map((look, i) => {
          const story = post || bubbles[i] ? null : stories[i];
          return (
            <div
              key={i}
              ref={(node) => {
                nodes.current[i] = node;
              }}
              onClick={() => poke(i)}
              className="absolute left-0 top-0 w-11 cursor-pointer md:w-[54px]"
            >
              <div className="absolute bottom-full left-1/2 mb-1 flex w-0 items-end justify-center">
                {bubbles[i] && (
                  <span key={bubbles[i]} data-bubble className={`${bubble} text-balance font-semibold`}>
                    {bubbles[i]}
                  </span>
                )}
                {story && (
                  <span key={story.say} data-bubble className={`${bubble} text-balance max-md:hidden`}>
                    <span className="font-semibold leading-snug">{story.say}</span>
                    {story.when && (
                      <span className="block text-xs text-ink-muted">{story.when}</span>
                    )}
                  </span>
                )}
              </div>
              <Critter look={look} className="block w-full" />
            </div>
          );
        })}
        <div
          ref={postRef}
          className="pointer-events-none absolute inset-x-0 z-10 flex -translate-y-1/2 justify-center px-6"
        >
          {post && (
            <p
              key={post.id}
              className="animate-pop-in max-w-full break-words rounded-3xl bg-ink px-5 py-2 text-center font-display text-base font-semibold leading-snug text-white md:max-w-md md:text-lg"
            >
              {post.text}
            </p>
          )}
        </div>
      </div>

      <p role="status" className="sr-only">
        {post ? `You posted: ${post.text}. The crowd replied: ${post.replies.join("; ")}.` : ""}
      </p>

      <div ref={composerRef} className="relative z-20 mt-68 w-full max-w-md md:mt-58 lg:mt-49">
        {post?.cats && <CatOnBox key={post.id} />}
        <form
          onSubmit={submit}
          className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_8px_24px_rgba(156,63,92,0.14)] focus-within:ring-3 focus-within:ring-accent"
        >
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={60}
            aria-label="Post something to the crowd"
            placeholder="Post something"
            className="min-w-0 flex-1 bg-transparent font-body text-base text-ink outline-none placeholder:text-ink-light"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-accent px-5 py-2 font-body text-sm font-semibold text-white transition-colors hover:bg-ink"
          >
            Post
          </button>
        </form>
        <div className={`mt-2.5 flex flex-wrap justify-center gap-2 md:-mx-10 ${post?.cats ? "invisible" : ""}`}>
          {suggestedPosts[suggestionSet].map((suggestion, i) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                publish(suggestion);
                setSuggestionSet((n) => (n + 1) % suggestedPosts.length);
              }}
              className={`cursor-pointer rounded-full bg-white/80 px-3 py-1.5 font-body text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-white ${i > 1 ? "max-md:hidden" : ""}`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {post?.cats && <CatParade key={post.id} />}
    </section>
  );
}
