import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Accordion, Button, Eyebrow, Reveal, Section, useInView, useScrollProgress } from '../components/ui.jsx';
import { CONSULT_URL, img } from '../site.js';
import Scribble from '../components/Scribble.jsx';

const SPECIALTIES = [
  { title: 'Couples Therapy', to: '/services', image: '1fb877f7-pexels-shkrabaanthony-7579107.jpg' },
  { title: 'Grief + Loss Therapy', to: '/new-page-1', image: '562e08d5-pexels-ivan-s-6788756.jpg' },
  { title: 'Expats', to: '/expats', image: '1a698edd-pexels-lensloji-264847388-21544306.jpg' },
  { title: 'Life Transitions', to: '/lifetransitions', image: '5e8f55f1-pexels-tiago-torres-3081471-4674680.jpg' },
];

const GRIEF_TEXT = (
  <>
    <p>
      I support clients navigating death-related grief, including the loss of a loved one, family
      member, friend, partner, pregnancy, pet, or another meaningful relationship. Death loss can
      shift your sense of normal, impact your relationships, bring up complicated emotions, and
      leave you trying to function while carrying a pain that does not always make sense to other
      people.
    </p>
    <p>
      I also support clients through other types of grief, because grief is not only about death.
      You may be grieving a relationship, a divorce, a version of yourself, a career change, a move,
      infertility, family estrangement, a major life transition, or the life you thought you would
      have by now.
    </p>
    <p>
      Grief can also be complex, meaning it may feel layered, confusing, delayed, complicated by the
      relationship, or hard to explain. I also work with anticipatory grief, which can happen when
      you are grieving before a loss fully happens, such as during illness, caregiving, major change,
      or the slow ending of something meaningful.
    </p>
    <p>
      My approach to grief is grounded, honest, and supportive. We do not rush it, minimize it, or
      force you to “move on.” We make space for what hurts while also helping you find ways to keep
      living, functioning, and reconnecting with yourself over time.
    </p>
  </>
);

const FOCUS = [
  {
    title: 'Relationship transitions and communication',
    body: (
      <>
        <p>
          This work focuses on the spaces where relationships begin to shift, whether through
          conflict, distance, or changing needs.
        </p>
        <p>
          Support is centered on helping individuals and couples understand patterns, strengthen
          communication, and move through transitions with greater clarity and intention. The goal
          is not simply to resolve conflict, but to create emotional safety, deeper understanding,
          and more sustainable connection.
        </p>
      </>
    ),
  },
  { title: 'Grief and Loss', body: GRIEF_TEXT },
  { title: 'Life Transitions', body: GRIEF_TEXT },
];

/* Portrait of Skye with the gold flower and glitter trail behind her. The two
   back pieces fly in from opposite sides and settle behind the portrait as it
   is revealed (positions taken from the live site's fluid-engine grid). */
const PARALLAX = 75; // px each way: 150px of travel in total

function FineArt() {
  const ref = useRef(null);
  const portrait = useRef(null);
  const together = useInView(ref, { threshold: 0.3 });

  // Parallax: the portrait drifts ±PARALLAX px against the scroll while
  // it is on screen (0 when the composition is centred in the viewport). The
  // value eases toward its target each frame so the motion glides.
  useEffect(() => {
    const box = ref.current;
    const pic = portrait.current;
    if (!box || !pic) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let current = 0;
    const target = () => {
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 .. 1 across the half viewport either side of centre.
      const t = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2)));
      return t * PARALLAX; // moves against the scroll: lags behind the page
    };
    const tick = () => {
      frame = 0;
      if (reduce.matches) {
        pic.style.removeProperty('--parallax');
        return;
      }
      const goal = target();
      current += (goal - current) * 0.12;
      if (Math.abs(goal - current) < 0.1) current = goal;
      pic.style.setProperty('--parallax', `${current.toFixed(2)}px`);
      if (current !== goal) frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    current = target();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div ref={ref} className={`fine-art ${together ? 'is-together' : ''}`}>
      <img className="fine-flower" src={img('9f06e49e-IMG_0330.png')} alt="" aria-hidden="true" />
      <img className="fine-glitter" src={img('3e0d7679-Untitled-design-46.png')} alt="" aria-hidden="true" />
      <img
        ref={portrait}
        className="fine-portrait"
        src={img('1b7595ec-03a3eb31-a206-45c3-b338-15304bf46476.png')}
        alt="Skye Glover, LPC, licensed professional counselor and founder of Planted Abroad specializing in grief, loss, couples counseling, and life transitions."
      />
    </div>
  );
}

function Barrier() {
  const ref = useRef(null);
  useScrollProgress(ref, '.barrier-item');
  return (
    <Section theme="white-bold" className="barrier" sectionRef={ref}>
      <img className="barrier-item barrier-envelope" src={img('d67e718a-IMG_0334.png')} alt="" aria-hidden="true" />
      <img className="barrier-item barrier-stars" src={img('77d0dde9-IMG_0339.png')} alt="" aria-hidden="true" />
      <img className="barrier-item barrier-seal" src={img('11fc39d1-IMG_0333.png')} alt="" aria-hidden="true" />
      <Reveal className="container center rel">
        <h2>
          Breaking the barriers for mental health support <em>at home and abroad.</em>
        </h2>
      </Reveal>
    </Section>
  );
}

/* The live site's scrolling banner: two marks, alternating, drifting left.
   Rendered twice so the -50% loop is seamless. */
const BANNER_MARKS = ['1c0905c3-IMG_0330.png', '7093cb16-IMG_0336.png'];
const BANNER_ITEMS = Array.from({ length: 24 }, (_, i) => BANNER_MARKS[i % 2]);

function LogoBanner() {
  return (
    <section className="logo-banner theme-bright-inverse" aria-hidden="true">
      <div className="logo-banner-track">
        {[...BANNER_ITEMS, ...BANNER_ITEMS].map((file, i) => (
          <div className="logo-banner-item" key={i}>
            <img src={img(file)} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* Background "video" shared by the hero and the "look fine" section, scrubbed
   by scroll: first frame at the top of the page, last frame when the bottom
   of the stage (end of the "look fine" text) reaches the bottom of the
   viewport. It is pinned (sticky) so it stays on screen the whole way.

   Seeking a <video> on every scroll step stutters, so the clip
   (gemini_generated_video.mp4) is pre-split into WebP frames in
   /hero-frames/ and drawn on a canvas. The playhead eases toward the scroll
   position and neighbouring frames are cross-faded, so motion is continuous
   even between the clip's 24fps frames. Regenerate the frames with:
   ffmpeg -i public/gemini_generated_video.mp4 -an -c:v libwebp -quality 70 \
     -compression_level 6 public/hero-frames/%03d.webp
   and update FRAME_COUNT. */
const FRAME_COUNT = 240;
const frameSrc = (i) => `/hero-frames/${String(i + 1).padStart(3, '0')}.webp`;
// Higher = follows the scroll more tightly; lower = more glide.
const EASE_PER_SECOND = 7;
// Parallel frame downloads.
const CONCURRENCY = 12;
// The loading screen waits for the first second of the clip (frames 1-24,
// loaded first); the rest keep loading in the background. Never longer than
// LOADER_MAX_MS, e.g. on a very slow connection.
const LOADER_FRAMES = 24;
const LOADER_MAX_MS = 3000;
// ...and once shown, stays at least this long so it doesn't just flash.
const LOADER_MIN_MS = 450;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Frame cache, kept at module level so the frames download once per visit:
   coming back to Home redraws from memory and skips the loading screen. */
const frameCache = {
  images: new Array(FRAME_COUNT),
  loaded: new Array(FRAME_COUNT).fill(false),
  count: 0,
  firstCount: 0, // settled frames among the first LOADER_FRAMES
  started: false,
  listeners: new Set(),
};
const framesNeeded = () => (prefersReducedMotion() ? 1 : LOADER_FRAMES);
const framesReady = () => frameCache.firstCount >= framesNeeded();

function loadFrames() {
  if (frameCache.started) return;
  frameCache.started = true;
  // First the opening second (what the loading screen waits for), then the
  // rest coarse-to-fine (every 16th frame, then 8th, 4th...) so any scroll
  // position has a nearby frame early. Reduced motion only needs frame 0.
  const queue = [];
  const seen = new Set();
  for (let i = 0; i < LOADER_FRAMES; i++) { seen.add(i); queue.push(i); }
  for (let step = 16; step >= 1; step /= 2) {
    for (let i = 0; i < FRAME_COUNT; i += step) {
      if (!seen.has(i)) { seen.add(i); queue.push(i); }
    }
  }
  if (prefersReducedMotion()) queue.length = 1;
  const done = (i, img) => {
    if (img) {
      frameCache.images[i] = img;
      frameCache.loaded[i] = true;
    }
    frameCache.count++;
    if (i < LOADER_FRAMES) frameCache.firstCount++;
    frameCache.listeners.forEach((fn) => fn(i));
    next();
  };
  const next = () => {
    const i = queue.shift();
    if (i === undefined) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = frameSrc(i);
    // decode() before use, so the first drawImage of a frame doesn't stall
    // the scroll animation while the browser decodes the WebP
    img.decode().then(() => done(i, img), () => done(i, null));
  };
  for (let k = 0; k < CONCURRENCY; k++) next();
}

/* Full-screen loading screen shown on the first visit while the frames
   download. Hero animations are paused under it (html.is-preloading) so
   they play when it fades out. */
function StageLoader() {
  const [visible, setVisible] = useState(() => !framesReady());
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.classList.add('is-preloading');
    const shownAt = performance.now();
    let finished = false;
    let fadeTimer = 0;
    let removeTimer = 0;
    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, LOADER_MIN_MS - (performance.now() - shownAt));
      fadeTimer = setTimeout(() => {
        setLeaving(true);
        root.classList.remove('is-preloading');
        removeTimer = setTimeout(() => setVisible(false), 600);
      }, wait);
    };
    const onFrame = () => {
      setProgress(Math.min(1, frameCache.firstCount / framesNeeded()));
      if (framesReady()) finish();
    };
    frameCache.listeners.add(onFrame);
    loadFrames();
    onFrame();
    const maxTimer = setTimeout(finish, LOADER_MAX_MS);
    return () => {
      frameCache.listeners.delete(onFrame);
      clearTimeout(maxTimer);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      root.classList.remove('is-preloading');
    };
  }, [visible]);

  if (!visible) return null;
  // portal to <body>: .page animates `transform`, which would make this
  // position: fixed overlay relative to the page instead of the viewport
  return createPortal(
    <div className={`stage-loader ${leaving ? 'is-leaving' : ''}`} role="status" aria-label="Loading">
      <img className="stage-loader-logo" src={img('22b5b458-Asset-61.png')} alt="Planted Abroad" />
      <div className="stage-loader-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>,
    document.body,
  );
}

function StageVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.closest('.hero-stage');
    if (!canvas || !stage) return;
    const ctx = canvas.getContext('2d');
    const reduce = prefersReducedMotion();
    const narrow = window.matchMedia('(max-width: 700px)');
    const { images: frames, loaded } = frameCache;

    let target = 0; // frame index (fractional) the scroll asks for
    let current = 0; // frame index currently drawn
    let drawn = -1;
    let raf = 0;
    let last = 0;

    const nearestLoaded = (i) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (loaded[i - d]) return i - d;
        if (loaded[i + d]) return i + d;
      }
      return -1;
    };

    // "object-fit: cover", anchored to the bottom (lamp base and sofa)
    const drawImage = (img) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      const x = (cw - w) * (narrow.matches ? 0.45 : 0.5);
      ctx.drawImage(img, x, ch - h, w, h);
    };

    const draw = (force = false) => {
      if (!force && Math.abs(current - drawn) < 0.002) return;
      const base = Math.floor(current);
      const frac = current - base;
      const a = loaded[base] ? base : nearestLoaded(base);
      if (a < 0) return;
      ctx.globalAlpha = 1;
      drawImage(frames[a]);
      const b = base + 1;
      if (a === base && frac > 0.01 && b < FRAME_COUNT && loaded[b]) {
        ctx.globalAlpha = frac;
        drawImage(frames[b]);
      }
      drawn = current;
    };

    const tick = (now) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      current += (target - current) * (1 - Math.exp(-EASE_PER_SECOND * dt));
      if (Math.abs(target - current) < 0.003) current = target;
      draw();
      if (current !== target) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; }
    };

    const onScroll = () => {
      if (reduce) return;
      const { top, height } = stage.getBoundingClientRect();
      const end = top + window.scrollY + height - window.innerHeight;
      const p = end > 0 ? Math.min(1, Math.max(0, window.scrollY / end)) : 1;
      target = p * (FRAME_COUNT - 1);
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.imageSmoothingQuality = 'high';
      draw(true);
    };

    // redraw when a frame at (or next to) the current position arrives
    const onFrame = (i) => {
      if (Math.abs(i - current) < 2 || drawn < 0) draw(true);
    };
    frameCache.listeners.add(onFrame);
    loadFrames();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    onScroll();
    current = target;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      frameCache.listeners.delete(onFrame);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <StageLoader />
      <div className="hero-stage-media" aria-hidden="true">
        <div className="hero-stage-pin">
          <canvas ref={ref} />
        </div>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero + "look fine" share one scroll-scrubbed background video */}
      <div className="hero-stage">
      <StageVideo />
      <section className="hero">
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-inner container">
          <div className="hero-copy">
            <p className="eyebrow hero-anim">Planted Abroad</p>
            <h1 className="hero-title hero-anim">
              Therapy for the <em>messy, human</em> seasons of life
            </h1>
            <p className="large hero-anim">
              Down-to-earth, no-fluff support for relationships, grief and life transitions
            </p>
            <div className="btn-row hero-anim">
              <Button to={CONSULT_URL}>Request a Consultation</Button>
              <Button to="/specialties" variant="ghost">My Specialties</Button>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* For the people who look fine */}
      <Section theme="dark" className="fine fine-over-video">
        <div className="container grid-2">
          <div className="fine-copy scribble-host">
            <Reveal variant="left">
              <h2>For the people who look fine on the outside</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="large">
                You’re <Scribble shape="curve" front>still going to work</Scribble>, answering texts,
                taking care of everyone else, and doing what needs to be done.
              </p>
              <p className="large">
                But your relationship is strained, grief keeps showing up in unexpected ways, or life
                has changed so much you{' '}
                <Scribble shape="circle" thickness={0.08}>barely recognize this version of yourself.</Scribble>
              </p>
              <p className="large">
                <Scribble shape="underline" thickness={0.15}>You don’t need more fluff</Scribble>, vague
                advice, or a space where you feel like you have to perform being okay.
              </p>
              <p className="large">
                You need honest support, practical tools, and a{' '}
                <Scribble shape="circle" thickness={0.08}>therapist</Scribble> who can help you make
                sense of what this season is asking of you.
              </p>
              <p className="large">
                <em>
                  This is an <Scribble shape="curve" front>affirming</Scribble> therapy space where all
                  identities are welcome.
                </em>
              </p>
            </Reveal>
          </div>
          <FineArt />
        </div>
      </Section>
      </div>

      {/* Barrier statement: seal, envelope, stars */}
      <Barrier />

      {/* My Specialties */}
      <Section theme="white">
        <div className="container">
          <Reveal className="center">
            <Eyebrow className="center">Specialties</Eyebrow>
            <h2 style={{ marginBottom: '3rem' }}>My Specialties</h2>
          </Reveal>
          <div className="grid-4 carousel">
            {SPECIALTIES.map((s, i) => (
              <Reveal key={s.title} className="card" delay={i * 0.1}>
                <Link to={s.to} className="card-img" aria-label={s.title} tabIndex={-1}>
                  <img src={img(s.image)} alt="" loading="lazy" />
                </Link>
                <span className="card-num">0{i + 1}</span>
                <h3 style={{ fontSize: 'var(--h4)' }}>{s.title}</h3>
                <Button to={s.to} variant="ghost">Learn More</Button>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Logo banner (live site: scrolling flower + branch marks) */}
      <LogoBanner />

      {/* Meet Skye */}
      <Section theme="white-bold" className="meet-section">
        <div className="container grid-2 meet">
          <Reveal variant="left" className="meet-photo">
            <img
              className="arch"
              src={img('cc35dea5-04a54796-7164-47c5-8639-afbd84f59ec6.png')}
              alt="Skye, seated in a green chair"
              loading="lazy"
              style={{ width: '100%', maxWidth: 360, background: 'var(--cream)' }}
            />
          </Reveal>
          <Reveal className="meet-copy" delay={0.12}>
            <Eyebrow>About</Eyebrow>
            <h2>Meet Skye</h2>
            <h4>The human behind the therapy</h4>
            <p className="large">
              I’m Skye, a down-to-earth millennial therapist for relationships, grief and life
              transitions.
            </p>
            <p>
              I believe therapy should feel human. You shouldn’t have to clean it up before bringing
              it to therapy. This is a space where you can show up exactly as you are, say the hard
              things out loud, and leave with practical tools that actually help in real life.
            </p>
            <p>
              My approach is warm, real, and no fluff, rooted in emotional honesty, clarity, and
              support that meets you where you are.
            </p>
            <div className="btn-row">
              <Button to="/about">Learn More</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Focus areas */}
      <Section theme="white" className="focus">
        <div className="container narrow">
          <Reveal>
            <Accordion items={FOCUS} />
          </Reveal>
        </div>
      </Section>

      {/* Closing invitation */}
      <Section theme="black" bg="/back_ground.jpeg" overlay={0.7} bgPosition="50% 70%">
        <Reveal className="container narrow center min-h-half">
          <div>
            <h2 className="upper">LET’S TALK ABOUT WHAT you NEED</h2>
            <p className="large">
              There’s no pressure and no commitment here. Just a space to see if this feels like the
              right support for you.
            </p>
            <div className="btn-row center">
              <Button to={CONSULT_URL}>Request a Consultation</Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
