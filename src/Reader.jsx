import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync, createPortal } from "react-dom";
import {
  ArrowDown,
  ArrowDownNarrowWide,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AudioLines,
  BellMinus,
  BellPlus,
  BookCheck,
  BookOpen,
  CaseSensitive,
  Captions,
  Check,
  ChartColumn,
  ChevronDown,
  Clock,
  FileCheck,
  FileText,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  CirclePlus,
  CircleCheck,
  Contrast,
  Download,
  EllipsisVertical,
  FlaskConical,
  Columns2,
  Rows2,
  Gauge,
  Keyboard,
  Languages,
  List,
  ListPlus,
  ListX,
  LogOut,
  Maximize,
  Maximize2,
  Minimize,
  MousePointerClick,
  PanelRight,
  Pilcrow,
  Pause,
  Play,
  Printer,
  Repeat2,
  RefreshCcw,
  RefreshCw,
  Reply,
  Settings,
  SkipBack,
  SkipForward,
  StepForward,
  SquarePen,
  Timer,
  Undo2,
  WrapText,
  X,
  Youtube,
} from "lucide-react";
import ReviewSession from "./ReviewSession.jsx";
import WidgetSmall from "./WidgetSmall.jsx";
import WidgetMedium from "./WidgetMedium.jsx";
import WidgetLarge from "./WidgetLarge.jsx";
import LynxChat from "./LynxChat.jsx";
import ReviewPanel, { ReviewFilter, cloneFilters, defaultFilters, extraFilterCount, mergeActivityFilters, reviewTermsFrom, reviewWordsFrom, withoutActivityLocked } from "./ReviewPanel.jsx";
import { formatMeanings, meaningChoices, meaningsFor } from "./meanings.js";
import { describePhrase, phraseCovers } from "./phrases.js";
import { pastSentences, sentenceFor, sentenceWords } from "./sentences.js";
import StatusButton, { WORD_BAR_STATUSES } from "./StatusButton.jsx";
import {
  AutoMoveSettings,
  BlueTermsModal,
  OutcomeDialog,
  ProgressPopover,
} from "./Accumulator.jsx";
import LessonComplete from "./LessonComplete.jsx";
import StatsPanel from "./StatsPanel.jsx";
import {
  coinsForStatus,
  loadPassed,
  loadPrefs,
  loadSwipeSeen,
  locateTerm,
  savePassed,
  savePrefs,
  saveSwipeSeen,
} from "./accumulator.js";
import logo from "../assets/LingQLogo_Light.png";
import streakIcon from "../assets/streak_icon.png";
import coinIcon from "../assets/coin_icon.png";
import flagIcon from "../assets/language_flag_icon.png";
import pageModeIcon from "../assets/pagemode_icon_light.png";
import sentenceModeIcon from "../assets/sentencemode_icon_light.png";
import videoPausedUi from "../assets/video-paused-ui.png";
import videoPlayingUi from "../assets/video-playing-ui.png";
import videoPlaying from "../assets/video-playing.png";
import theaterVideo from "../assets/theater-video.jpg";
import theaterChannel from "../assets/theater-channel.jpg";
import theaterSuggested from "../assets/theater-suggested.jpg";
import youtubeWordmark from "../assets/youtube-wordmark.png";
import lynxIcon from "../assets/lynx_icon_light.png";
import lynxIconOnDark from "../assets/lynx-icon-on-dark.png";
import { RotateCcw5, RotateCcw10, RotateCcw15, RotateCcw30, RotateCw5, RotateCw10, RotateCw15, RotateCw30 } from "../skip-icons.tsx";
import reviewIcon from "../assets/review_icon_light.png";
import reviewIconOnDark from "../assets/review-icon-on-dark.png";
import lingqIcon from "../assets/LingQ-Icon.png";
import thumbnail from "../assets/lesson-thumbnail.jpg";
import headphonesIcon from "../assets/headphones.svg";

const LESSON_TITLE = "Mehrere Sprachen auf einmal lernen?! Wie lange jeden Tag lernen?";
const LESSON_COURSE = "YouTube auf Deutsch";
const LESSON_IDENTITY = { image: thumbnail, title: LESSON_TITLE, course: LESSON_COURSE };

const PARAGRAPHS = [
  "Also der erste, würde ich sagen, ist erst mal die Zeit.",
  "Ja, natürlich, wenn du vorhast, wirklich eine Sprache gut zu lernen, musst du natürlich eine ganze Menge Zeit aufwenden, und je nachdem, wie voll dein Wochenplan ist, ist vielleicht gar nicht die Zeit da, um jetzt mehrere Sprachen gleichzeitig zu lernen.",
  "Also das muss man natürlich beachten.",
  "Wenn du jetzt sowieso maximal jeden Tag 15 Minuten zur Verfügung hast, dann wirst du wahrscheinlich nicht weit kommen mit mehreren Sprachen, ja.",
  "Also, und wir gehen davon aus, für den Fall, dass du gute Levels erreichen möchtest, ja.",
  "Es ist auch möglich, dass du zehn Sprachen gleichzeitig lernst und dann in keiner Sprache wirklich gute Fortschritte machst.",
  "Aber wenn es dir irgendwie Spaß macht und du willst in allen Sprachen nur ein paar Sätze lernen, dann kannst du das natürlich machen, aber meine Tipps sind jetzt dahingehend, dass du auch wirklich Erfolge feierst, ja, sag ich mal so.",
  "Und der zweite große Faktor in diesem, dieser Frage ist: Welche Sprachen hast du denn vor zu lernen?",
  "Ja, weil ich würde nicht unbedingt empfehlen, vor allem wenn du nicht viel Erfahrung hast mit dem Sprachenlernen, würde ich nicht empfehlen, jetzt von null anzufangen, zwei sehr schwere Sprachen zu lernen, ja, zum Beispiel Arabisch und Japanisch.",
  "Ja, also wenn da, das ist in meinen Augen quasi zum Scheitern verurteilt, weil eine dieser Sprachen schon mehr als genug ist und da kannst du schon und musst du schon mehr als genug Zeit aufwenden, um da wirklich ein gutes Level zu erreichen.",
  "D.h. in so einem Fall würde ich mich lieber erstmal auf eine dieser Sprachen beschränken, und wenn du dann irgendwann ein gutes Level erreicht hast oder keine Lust mehr hast, sag ich mal, dann kannst du natürlich auch zur nächsten Sprache übergehen.",
  "Ein ähnlicher Fall, den, oder eine ähnliche Konstellation, die ich auch nicht unbedingt empfehlen würde, ist jetzt, wenn du von null anfängst, zwei sehr ähnliche Sprachen zu lernen, ja, sag ich mal Spanisch und Portugiesisch oder so.",
  "Ja, also kann man machen, ja, aber wenn du jetzt wirklich von null anfängst, dann wird es einfach sehr verwirrend sein, weil die Sprachen einfach so ähnlich sind und du kannst du gar nicht zuordnen, oh, ist das jetzt, ist es jetzt Spanisch oder ist das Portugiesisch oder ist das jetzt Italienisch oder Spanisch.",
  "Das würde ich nicht empfehlen.",
  "Ich würde dir, das kannst du aber ohne Probleme machen, sobald du in einer dieser Sprachen ein gutes Level erreicht hast, ja, eine gute Basis, mittleres Niveau vielleicht erreicht hast, dann kannst du auch anfangen, eine andere romanische Sprache zu lernen und die andere dennoch weiter voranzutreiben.",
  "Ja, das ist möglich, aber dieses beides von null anfangen kann ein bisschen verwirrend sein.",
  "Möglich ist es, ja, aber wie gesagt, würde ich es nicht unbedingt empfehlen.",
];

const SCROLL_PARAGRAPHS = [];
// Prototype lesson only. A few sentences stay joined so By paragraphs reads as paragraphs, not as one sentence per block.
const PARAGRAPH_GROUPS = [
  [0, 1],
  [2, 3],
  [4, 5, 6],
  [7, 8],
  [9, 10],
  [11, 12],
  [13, 14],
  [15, 16],
];

const PAGE_COUNT = PARAGRAPHS.length;
// 16px pad + 42px button (10px + 20px label + 10px + 2px border) + 16px pad.
const COMPLETE_BLOCK = 74;

const WORD = /[\p{L}\p{N}]+/gu;

function tokenize(paragraph) {
  const tokens = [];
  let lastIndex = 0;

  for (const match of paragraph.matchAll(WORD)) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: paragraph.slice(lastIndex, match.index) });
    }
    tokens.push({ type: "word", value: match[0] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < paragraph.length) {
    tokens.push({ type: "text", value: paragraph.slice(lastIndex) });
  }

  return tokens;
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function buildLesson(paragraphs) {
  const tokenized = paragraphs.map(tokenize);
  const words = tokenized.flatMap((tokens) => tokens.filter((token) => token.type === "word"));
  const knownCount = Math.round(words.length * 0.75);
  const remaining = words.length - knownCount;
  const lingqCount = Math.floor(remaining / 2);
  const order = shuffle(words);

  order.forEach((token, index) => {
    if (index < knownCount) {
      token.kind = "known";
      return;
    }
    if (index < knownCount + lingqCount) {
      token.kind = "lingq";
      return;
    }
    token.kind = "new";
  });

  shuffle(order.filter((token) => token.kind === "lingq")).forEach((token, index) => {
    token.level = (index % 4) + 1;
  });

  const levelStatus = [null, "New", "Recognized", "Familiar", "Learned"];
  words.forEach((token) => {
    if (token.kind === "known") token.status = "Known";
    else if (token.kind === "lingq") token.status = levelStatus[token.level];
    else token.status = "New";
  });

  return tokenized;
}

const STATUS_APPEARANCE = {
  Ignored: { kind: "ignored", level: null },
  New: { kind: "lingq", level: 1 },
  Recognized: { kind: "lingq", level: 2 },
  Familiar: { kind: "lingq", level: 3 },
  Learned: { kind: "lingq", level: 4 },
  Known: { kind: "known", level: null },
};

const LESSON = buildLesson([...PARAGRAPHS, ...SCROLL_PARAGRAPHS]);

const MODES = [
  { id: "page", label: "Page Mode" },
  { id: "sentence", label: "Sentence Mode" },
  { id: "scroll", label: "Scroll Mode" },
];

function lessonCounts(lesson) {
  const seen = new Set();
  const counts = { blue: 0, lingqs: 0, known: 0 };
  lesson.forEach((paragraph) => {
    paragraph.forEach((token) => {
      if (token.type !== "word") return;
      const key = token.value.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      if (token.kind === "new") counts.blue += 1;
      else if (token.kind === "lingq") counts.lingqs += 1;
      else if (token.kind === "known") counts.known += 1;
    });
  });
  return counts;
}

function LessonDetailStats({ blue, lingqs, known }) {
  const total = blue + lingqs + known;
  const parts = [
    { key: "new", label: "New words", count: blue, percent: total ? Math.round((blue / total) * 100) : 0 },
    { key: "lingq", label: "LingQs", count: lingqs },
    { key: "known", label: "Known words", count: known },
  ];
  return (
    <div className="lesson-detail-stats">
      {parts.map((part) => (
        <div key={part.key} className="lesson-detail-stat" style={{ flex: `${Math.max(part.count, 1)} 1 0` }}>
          <span className={`lesson-detail-bar is-${part.key}`} aria-hidden="true" />
          <span className="lesson-detail-copy">
            <span>{part.label}</span>
            <b>
              {part.count.toLocaleString()}
              {part.percent != null ? <span>({part.percent}%)</span> : null}
            </b>
          </span>
        </div>
      ))}
    </div>
  );
}

function LessonCourseLine({ blue, lingqs, known, open, chevronRef }) {
  const rowRef = useRef(null);
  const [visible, setVisible] = useState(2);
  const [shrinkCourse, setShrinkCourse] = useState(false);

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;

    function measure() {
      const course = row.querySelector(".lesson-course-name");
      const divider = row.querySelector(".lesson-course-divider");
      const newer = row.querySelector('[data-stat="new"]');
      const lingq = row.querySelector('[data-stat="lingqs"]');
      if (!course || !divider || !newer || !lingq) return;

      const overflow = () => row.scrollWidth > row.clientWidth + 1;
      course.classList.add("is-full");
      newer.classList.remove("is-hidden");
      lingq.classList.remove("is-hidden");

      let next = 2;
      if (overflow()) {
        next = 1;
        lingq.classList.add("is-hidden");
      }
      if (overflow()) {
        next = 0;
        newer.classList.add("is-hidden");
      }
      const shrink = overflow();
      course.classList.toggle("is-full", !shrink);

      setVisible((value) => (value === next ? value : next));
      setShrinkCourse((value) => (value === shrink ? value : shrink));
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, [blue, lingqs]);

  return (
    <div className="lesson-course-row" ref={rowRef}>
      <p className={`lesson-course-name${shrinkCourse ? "" : " is-full"}`}>{LESSON_COURSE}</p>
      <span className="lesson-course-divider" aria-hidden="true" />
      <span className="lesson-inline-stats">
        <span className={`lesson-fact${visible > 0 ? "" : " is-hidden"}`} data-stat="new">
          <span className="lesson-fact-dot is-new" aria-hidden="true" />
          <span>{blue.toLocaleString()}</span>
        </span>
        <span className={`lesson-fact${visible > 1 ? "" : " is-hidden"}`} data-stat="lingqs">
          <span className="lesson-fact-dot is-lingq" aria-hidden="true" />
          <span>{lingqs.toLocaleString()}</span>
        </span>
      </span>
      <span className={`lesson-more${open ? " is-open" : ""}`}>
        <span className="lesson-more-button" ref={chevronRef}>
          <ChevronDown size={14} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </span>
      </span>
    </div>
  );
}

function LessonSection({ blue, lingqs, known }) {
  const rootRef = useRef(null);
  const chevronRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [touch, setTouch] = useState(false);
  const [place, setPlace] = useState(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (max-width: 767px)");
    const apply = () => setTouch(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!open || !touch) return undefined;
    function onPointerDown(event) {
      if (rootRef.current?.contains(event.target)) return;
      setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, touch]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    const anchor = rootRef.current;
    if (!anchor) return undefined;

    function placeCard() {
      const box = anchor.getBoundingClientRect();
      const margin = 12;
      const left = Math.max(margin, box.left);
      const width = Math.min(360, window.innerWidth - left - margin);
      setPlace({ left, top: box.bottom + 4, width });
    }

    placeCard();
    window.addEventListener("resize", placeCard);
    const header = anchor.closest(".reader-header");
    const observer = header ? new ResizeObserver(placeCard) : null;
    observer?.observe(header);
    return () => {
      window.removeEventListener("resize", placeCard);
      observer?.disconnect();
    };
  }, [open]);

  return (
    <div
      className={`lesson-section${open ? " is-open" : ""}`}
      ref={rootRef}
      onMouseEnter={() => { if (!touch) setOpen(true); }}
      onMouseLeave={() => { if (!touch) setOpen(false); }}
    >
      <button
        type="button"
        className="lesson-section-hit"
        aria-label="Lesson details"
        aria-expanded={open}
        onClick={(event) => {
          if (event.target.closest(".lesson-more-card")) return;
          if (touch) setOpen((value) => !value);
          else setOpen(true);
        }}
      />
      <img
        className="lesson-thumb"
        src={thumbnail}
        alt=""
        width={40}
        height={40}
      />
      <div className="lesson-titles">
        <h1>{LESSON_TITLE}</h1>
        <LessonCourseLine blue={blue} lingqs={lingqs} known={known} open={open} chevronRef={chevronRef} />
      </div>
      {open && place ? (
        <div
          className="lesson-more-card"
          style={{ position: "fixed", left: place.left, top: place.top, width: place.width }}
        >
          <div className="lesson-detail-meta">
            <span className="lesson-detail-level">
              <span className="lesson-level-bars" aria-hidden="true">
                <span className="is-on" />
                <span />
                <span />
              </span>
              Beg 1
            </span>
            <span className="lesson-detail-rule" aria-hidden="true" />
            <span className="lesson-detail-time">
              <img src={headphonesIcon} alt="" width={14} height={14} />
              {formatAudioTime(AUDIO_DURATION)}
            </span>
          </div>
          <span className="lesson-detail-divider" aria-hidden="true" />
          <LessonDetailStats blue={blue} lingqs={lingqs} known={known} />
        </div>
      ) : null}
    </div>
  );
}

function modeIcon(id, size = 24) {
  if (id === "sentence") return <img src={sentenceModeIcon} alt="" width={size} height={size} />;
  if (id === "scroll") return <WrapText size={size} strokeWidth={1.5} absoluteStrokeWidth />;
  return <img src={pageModeIcon} alt="" width={size} height={size} />;
}

const REVIEW_CARDS = {
  page: "Page Vocabulary Review",
  sentence: "Sentence Vocabulary Review",
  lesson: "Lesson Vocabulary Review",
};

function reviewScopeForMode(readingMode) {
  if (readingMode === "sentence") return "sentence";
  return "page";
}

function ReviewActionsMenu({ onChoose }) {
  return (
    <div className="reader-menu vocab-menu" role="menu">
      <div className="reader-menu-group">
        <MenuRow role="menuitem" label="Manage Vocabulary" onClick={() => onChoose("manage")}>
          <ArrowUpRight className="reader-menu-chevron" size={12} strokeWidth={1.5} absoluteStrokeWidth />
        </MenuRow>
        <MenuRow
          role="menuitem"
          icon={<Settings size={16} strokeWidth={1.5} absoluteStrokeWidth />}
          label="Settings"
          onClick={() => onChoose("settings")}
        />
      </div>
    </div>
  );
}

function ModeMenu({ mode, onChoose }) {
  return (
    <div className="mode-menu reader-menu" role="menu">
      <div className="reader-menu-group">
        {MODES.map((item) => (
          <MenuRow
            key={item.id}
            role="menuitemradio"
            checked={item.id === mode}
            current={item.id === mode}
            icon={modeIcon(item.id, 16)}
            label={item.label}
            onClick={() => onChoose(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

const THEMES = [
  { id: "light", label: "Light", color: "#ffffff", border: "#f1f3f4" },
  { id: "dark", label: "Dark", color: "#1e2328", border: "#49525b" },
  { id: "sepia", label: "Sepia", color: "#fffaed", border: "#f1f3f4" },
  { id: "mint", label: "Mint", color: "#c6e7ce", border: "#f1f3f4" },
  { id: "royal", label: "Royal blue", color: "#254685", border: "#f1f3f4" },
];

const FONT_STYLES = [
  ["Rubik", "400", "Rubik Original"],
  ["Rubik", "700", "Rubik Bold"],
  ["Georgia, serif", "400", "Georgia Serif"],
  ["DM Sans", "400", "Adys"],
  ["Barlow Condensed, sans-serif", "400", "Bariol Serif"],
  ["Roboto, sans-serif", "400", "Roboto"],
  ["Spectral, serif", "400", "Spectral"],
  ["Lora, serif", "400", "Lora"],
  ["Poppins, sans-serif", "400", "Poppins"],
  ["Inter, sans-serif", "400", "Inter"],
  ["Bodoni Moda, serif", "400", "Bodoni"],
  ["Open Sans, sans-serif", "400", "Open Sans"],
  ["Noto Serif, serif", "400", "Noto Serif"],
];

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const onChange = () => setMobile(query.matches);
    query.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, []);
  return mobile;
}

function useMinWidth(minWidth) {
  const queryText = `(min-width: ${minWidth}px)`;
  const [matches, setMatches] = useState(() => window.matchMedia(queryText).matches);
  useEffect(() => {
    const query = window.matchMedia(queryText);
    const onChange = () => setMatches(query.matches);
    query.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [queryText]);
  return matches;
}

function useIsWide() {
  return useMinWidth(1025);
}

const SKIP_INTERVALS = [5, 10, 15, 30];
const SKIP_ICONS = {
  back: { 5: RotateCcw5, 10: RotateCcw10, 15: RotateCcw15, 30: RotateCcw30 },
  forward: { 5: RotateCw5, 10: RotateCw10, 15: RotateCw15, 30: RotateCw30 },
};

function SkipControl({ direction, seconds, onSeconds, className }) {
  const [open, setOpen] = useState(false);
  const hold = useRef(null);
  const origin = useRef(null);
  const held = useRef(false);
  const wasOpen = useRef(false);
  const Icon = SKIP_ICONS[direction][seconds];
  const label = `${direction === "back" ? "Back" : "Forward"} ${seconds} seconds`;

  function clearHold() {
    clearTimeout(hold.current);
    hold.current = null;
  }

  useEffect(() => () => clearHold(), []);

  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".skip-menu, .skip-control")) return;
      setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <span className={`skip-control${direction === "forward" ? " is-forward" : ""}`}>
      <button
        type="button"
        className={className}
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="menu"
        onPointerDown={(event) => {
          if (event.button != null && event.button !== 0) return;
          wasOpen.current = open;
          held.current = false;
          origin.current = { x: event.clientX, y: event.clientY };
          clearHold();
          hold.current = setTimeout(() => {
            held.current = true;
            setOpen(true);
          }, 400);
        }}
        onPointerMove={(event) => {
          if (!origin.current || !hold.current) return;
          if (Math.hypot(event.clientX - origin.current.x, event.clientY - origin.current.y) > 8) clearHold();
        }}
        onPointerUp={() => {
          clearHold();
          if (wasOpen.current && !held.current) setOpen(false);
        }}
        onPointerCancel={() => clearHold()}
        onPointerLeave={() => {
          if (!held.current) clearHold();
        }}
        onClick={(event) => {
          if (!held.current) return;
          event.preventDefault();
          event.stopPropagation();
          held.current = false;
        }}
        onContextMenu={(event) => event.preventDefault()}
      >
        <Icon size={20} strokeWidth={1.5} absoluteStrokeWidth />
      </button>
      {open ? (
        <div className="skip-menu reader-menu" role="menu" aria-label={direction === "back" ? "Back interval" : "Forward interval"}>
          <div className="reader-menu-group">
            {SKIP_INTERVALS.map((step) => {
              const StepIcon = SKIP_ICONS[direction][step];
              const selected = step === seconds;
              return (
                <MenuRow
                  key={step}
                  role="menuitemradio"
                  checked={selected}
                  current={selected}
                  icon={<StepIcon className="skip-menu-icon" size={20} strokeWidth={1.5} absoluteStrokeWidth />}
                  label={`${step} seconds`}
                  onClick={() => {
                    onSeconds(step);
                    setOpen(false);
                  }}
                >
                  {selected ? <Check size={16} strokeWidth={1.5} absoluteStrokeWidth /> : <span className="skip-menu-check" aria-hidden="true" />}
                </MenuRow>
              );
            })}
          </div>
        </div>
      ) : null}
    </span>
  );
}

function MenuRow({ icon, label, onClick, children, destructive, role, checked, current }) {
  return (
    <div className="reader-menu-row">
      <button
        type="button"
        role={role}
        aria-checked={checked}
        className={`reader-menu-item${destructive ? " is-destructive" : ""}${current ? " is-current" : ""}`}
        onClick={onClick}
      >
        {icon}
        <span>{label}</span>
        {children}
      </button>
    </div>
  );
}

const LESSON_TYPES = [
  { id: "video", label: "Video" },
  { id: "audio", label: "Audio Only" },
  { id: "both", label: "Audio & Video" },
];

function DemoSettings({ lessonType, onLessonType, panelTabs, onPanelTabs, inPlaylist, onPlaylist, playerLayout, onPlayerLayout, onResetPassed, onResetHint, onClose }) {
  return (
    <div className="demo-settings-layer" onClick={onClose}>
      <div
        className="demo-settings"
        role="dialog"
        aria-labelledby="demo-settings-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="demo-settings-heading">
          <p id="demo-settings-title">Demo settings</p>
          <button type="button" className="demo-settings-close" aria-label="Close demo settings" onClick={onClose}>
            <X size={16} strokeWidth={1.5} absoluteStrokeWidth />
          </button>
        </div>
        <p className="demo-settings-note">Placeholder for previewing lesson formats. Not part of the reader.</p>
        <div className="demo-type">
          <p id="demo-type-label">Lesson type</p>
          <div role="radiogroup" aria-labelledby="demo-type-label">
            {LESSON_TYPES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={lessonType === item.id}
                className={lessonType === item.id ? "is-selected" : ""}
                onClick={() => onLessonType(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="demo-type">
          <p id="demo-panel-label">Side panel</p>
          <div role="radiogroup" aria-labelledby="demo-panel-label">
            <button type="button" role="radio" aria-checked={!panelTabs} className={panelTabs ? "" : "is-selected"} onClick={() => onPanelTabs(false)}>
              Default
            </button>
            <button type="button" role="radio" aria-checked={panelTabs} className={panelTabs ? "is-selected" : ""} onClick={() => onPanelTabs(true)}>
              Tabs
            </button>
          </div>
        </div>
        <div className="demo-type">
          <p id="demo-playlist-label">Playlist</p>
          <div role="radiogroup" aria-labelledby="demo-playlist-label">
            <button type="button" role="radio" aria-checked={inPlaylist} className={inPlaylist ? "is-selected" : ""} onClick={() => onPlaylist(true)}>
              In a playlist
            </button>
            <button type="button" role="radio" aria-checked={!inPlaylist} className={inPlaylist ? "" : "is-selected"} onClick={() => onPlaylist(false)}>
              Not in a playlist
            </button>
          </div>
        </div>
        <div className="demo-type">
          <p id="demo-player-label">Player</p>
          <div role="radiogroup" aria-labelledby="demo-player-label">
            <button type="button" role="radio" aria-checked={playerLayout === "centered"} className={playerLayout === "centered" ? "is-selected" : ""} onClick={() => onPlayerLayout("centered")}>
              Centered
            </button>
            <button type="button" role="radio" aria-checked={playerLayout === "light"} className={playerLayout === "light" ? "is-selected" : ""} onClick={() => onPlayerLayout("light")}>
              Centered, light
            </button>
            <button type="button" role="radio" aria-checked={playerLayout === "default"} className={playerLayout === "default" ? "is-selected" : ""} onClick={() => onPlayerLayout("default")}>
              Left-aligned
            </button>
          </div>
        </div>
        <div className="demo-reset">
          <button type="button" onClick={onResetPassed}>Reset passed blue terms</button>
          <button type="button" onClick={onResetHint}>Reset swipe hint</button>
        </div>
      </div>
    </div>
  );
}

function menuGlyph(Icon) {
  return <Icon size={16} strokeWidth={1.5} absoluteStrokeWidth />;
}

function menuChevron(Icon) {
  return <Icon className="reader-menu-chevron" size={12} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />;
}

const READER_PLAYLISTS = ["Active Playlist", "YouTube auf Deutsch", "Deutsche Nachrichten"];

const PANEL_TABS = [
  { id: "term", label: "Term" },
  { id: "review", label: "Review" },
  { id: "lynx", label: "Lynx" },
];

function SidePanelTabs({ tab, onSelect }) {
  function onKeyDown(event) {
    const index = PANEL_TABS.findIndex((item) => item.id === tab);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = event.key === "ArrowRight" ? (index + 1) % PANEL_TABS.length : (index + PANEL_TABS.length - 1) % PANEL_TABS.length;
    onSelect(PANEL_TABS[next].id);
  }

  return (
    <div className="side-panel-tabs" role="tablist" aria-label="Side panel" onKeyDown={onKeyDown}>
      {PANEL_TABS.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          id={`side-panel-tab-${item.id}`}
          aria-controls={`side-panel-panel-${item.id}`}
          aria-selected={tab === item.id}
          tabIndex={tab === item.id ? 0 : -1}
          onClick={() => onSelect(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function ReaderOptionsMenu({ mode, showTranslation, onToggleTranslation, showDictionary, onToggleDictionary, textLayout, onTextLayout, autoAdvance, onToggleAutoAdvance, onOpenDemo, onOpenSettings, onOpenLynx, onClose }) {
  const mobile = useIsMobile();
  const menuRef = useRef(null);
  const closeTimer = useRef(null);
  const apex = useRef(null);
  const sheetHeight = useRef(0);
  const [openSub, setOpenSub] = useState(null);
  const [drill, setDrill] = useState(null);
  const [subscribed, setSubscribed] = useState(false);
  const [playlists, setPlaylists] = useState(["Active Playlist"]);

  function clearClose() {
    clearTimeout(closeTimer.current);
  }

  function inGrace(point) {
    const submenu = menuRef.current?.querySelector(".reader-submenu");
    if (!apex.current || !submenu) return false;
    const rect = submenu.getBoundingClientRect();
    const a = apex.current;
    const b = { x: rect.right, y: rect.top - 8 };
    const c = { x: rect.right, y: rect.bottom + 8 };
    const sign = (p1, p2, p3) => (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
    const d1 = sign(point, a, b);
    const d2 = sign(point, b, c);
    const d3 = sign(point, c, a);
    return !(((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)));
  }

  useEffect(() => () => clearClose(), []);

  useLayoutEffect(() => {
    if (mobile || !openSub || !menuRef.current) return undefined;
    const menu = menuRef.current;
    const row = menu.querySelector(`[data-sub="${openSub}"]`);
    const submenu = menu.querySelector(":scope > .reader-submenu");
    const scroller = menu.querySelector(".reader-menu-scroll");
    if (!row || !submenu) return undefined;
    function place() {
      const menuBox = menu.getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      let top = rowBox.top - menuBox.top - 6;
      const bottom = menuBox.top + top + submenu.offsetHeight;
      if (bottom > window.innerHeight - 8) top -= bottom - (window.innerHeight - 8);
      if (menuBox.top + top < 8) top += 8 - (menuBox.top + top);
      submenu.style.top = `${top}px`;
    }
    place();
    scroller?.addEventListener("scroll", place);
    window.addEventListener("resize", place);
    return () => {
      scroller?.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [mobile, openSub, subscribed, playlists, showTranslation, mode]);

  useLayoutEffect(() => {
    const sheet = menuRef.current;
    if (!mobile || !sheet) return undefined;
    const next = sheet.offsetHeight;
    const previous = sheetHeight.current;
    sheetHeight.current = next;
    if (!previous || previous === next) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    sheet.style.height = `${previous}px`;
    sheet.classList.add("is-animating");
    const frame = requestAnimationFrame(() => {
      sheet.style.height = `${next}px`;
    });
    function done() {
      sheet.style.height = "";
      sheet.classList.remove("is-animating");
    }
    sheet.addEventListener("transitionend", done);
    return () => {
      cancelAnimationFrame(frame);
      sheet.removeEventListener("transitionend", done);
    };
  }, [mobile, drill, playlists, subscribed]);

  function onMenuMove(event) {
    if (mobile) return;
    const point = { x: event.clientX, y: event.clientY };
    if (event.target.closest(".reader-submenu")) {
      clearClose();
      return;
    }
    const row = event.target.closest("[data-sub]");
    if (row) {
      const id = row.dataset.sub;
      if (openSub === id) {
        apex.current = point;
        clearClose();
        return;
      }
      if (openSub && inGrace(point)) {
        clearClose();
        closeTimer.current = setTimeout(() => {
          apex.current = point;
          setOpenSub(id);
        }, 300);
        return;
      }
      apex.current = point;
      clearClose();
      setOpenSub(id);
      return;
    }
    if (!openSub) return;
    if (inGrace(point)) {
      clearClose();
      closeTimer.current = setTimeout(() => {
        setOpenSub(null);
        apex.current = null;
      }, 300);
      return;
    }
    clearClose();
    setOpenSub(null);
    apex.current = null;
  }

  function onMenuLeave() {
    if (mobile || !openSub) return;
    clearClose();
    closeTimer.current = setTimeout(() => {
      setOpenSub(null);
      apex.current = null;
    }, 300);
  }

  function chooseSubmenu(id) {
    if (mobile) {
      setDrill(id);
      return;
    }
    apex.current = null;
    flushSync(() => setOpenSub(id));
    menuRef.current?.querySelector(":scope > .reader-submenu .reader-menu-item")?.focus();
  }

  function togglePlaylist(title) {
    setPlaylists((current) => (
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title]
    ));
  }

  function row(id, label, icon, { onClick, trailing, danger, sub, plain, keepOpen, href, note } = {}) {
    const open = !mobile && openSub === id;
    const className = `reader-menu-item${danger ? " is-destructive" : ""}${open ? " is-open" : ""}${plain ? " is-plain" : ""}`;
    const content = (
      <>
        {icon || null}
        <span className="reader-menu-copy">
          <span>{label}</span>
          {note ? <span className="reader-menu-note">{note}</span> : null}
        </span>
        {trailing?.type === "toggle" ? (
          <span className={`menu-toggle${trailing.on ? " is-on" : ""}`} aria-hidden="true"><span /></span>
        ) : null}
        {trailing?.type === "meta" ? <span className="reader-menu-meta">{trailing.label}</span> : null}
        {trailing?.type === "chevron" ? menuChevron(ChevronRight) : null}
      </>
    );
    return (
      <div key={id} className={`reader-menu-row${sub ? " reader-menu-submenu-anchor" : ""}${open ? " is-open" : ""}`} data-sub={sub ? id : undefined}>
        {href ? (
          <a className={className} role="menuitem" href={href} target="_blank" rel="noopener noreferrer" onClick={onClose}>
            {content}
          </a>
        ) : (
          <button
            type="button"
            className={className}
            role={trailing?.type === "toggle" ? "menuitemcheckbox" : "menuitem"}
            aria-checked={trailing?.type === "toggle" ? trailing.on : undefined}
            aria-haspopup={sub ? "menu" : undefined}
            aria-expanded={sub && !mobile ? open : undefined}
            onClick={() => {
              if (sub) {
                chooseSubmenu(id);
                return;
              }
              onClick?.();
              if (!keepOpen && mobile) onClose();
            }}
          >
            {content}
          </button>
        )}
      </div>
    );
  }

  const courseItems = [
    row("view-course", "View Course", menuGlyph(BookOpen)),
    row(subscribed ? "unsubscribe" : "subscribe", subscribed ? "Unsubscribe" : "Subscribe", menuGlyph(subscribed ? BellMinus : BellPlus), {
      danger: subscribed,
      keepOpen: true,
      onClick: () => setSubscribed((value) => !value),
    }),
    row("edit-course", "Edit Course", menuGlyph(SquarePen)),
  ];
  const playlistItems = [
    row("new-playlist", "New Playlist", menuGlyph(CirclePlus)),
    <div key="playlist-divider" className="reader-menu-divider" />,
    ...READER_PLAYLISTS.filter((title) => !playlists.includes(title)).map((title) => (
      row(`add-${title}`, title, null, { plain: true, keepOpen: true, onClick: () => togglePlaylist(title) })
    )),
  ];
  const downloadItems = [
    row("download-audio", "Download Audio", menuGlyph(Download)),
    row("download-srt", "Download SRT File", menuGlyph(Download)),
    row("print-lesson", "Print Lesson", menuGlyph(Printer)),
  ];
  const helpItems = [
    row("quick-start", "Quick Start Guide", menuGlyph(Timer)),
    row("grammar-guide", "Grammar Guide", menuGlyph(BookCheck)),
    row("keyboard-shortcuts", "Keyboard Shortcuts", menuGlyph(Keyboard)),
    row("knowledge-base", "Knowledge Base", <img src={lingqIcon} alt="" width={16} height={16} />, { href: "https://forum.lingq.com/c/knowledge-base/299" }),
    row("chat-lynx", "Ask Lynx AI", <img src={lynxIcon} alt="" width={16} height={16} />, { onClick: onOpenLynx }),
  ];

  const groups = [
    [
      row("demo", "Demo settings", menuGlyph(FlaskConical), { onClick: onOpenDemo }),
    ],
    [
      mode === "page" || mode === "scroll" ? row("text-layout", "Text layout", menuGlyph(Pilcrow), {
        keepOpen: true,
        onClick: onTextLayout,
        trailing: { type: "meta", label: textLayout === "sentences" ? "By sentences" : "By paragraphs" },
      }) : null,
      mode === "page" || mode === "scroll" ? row("translations", "Show Translations", menuGlyph(Languages), {
        keepOpen: true,
        onClick: onToggleTranslation,
        note: "When viewing sentences",
        trailing: { type: "toggle", on: showTranslation },
      }) : null,
      row("refresh-translations", "Refresh Translations", menuGlyph(RefreshCcw)),
      mode === "page" || mode === "sentence" ? row("auto-advance", "Auto-advance", menuGlyph(StepForward), {
        keepOpen: true,
        onClick: onToggleAutoAdvance,
        trailing: { type: "toggle", on: autoAdvance },
      }) : null,
      mode === "sentence" ? row("dictionary", "Show vocabulary list", menuGlyph(List), {
        keepOpen: true,
        onClick: onToggleDictionary,
        trailing: { type: "toggle", on: showDictionary },
      }) : null,
      row("simplify", "Simplify Lesson", menuGlyph(ArrowDownNarrowWide)),
      row("regenerate", "Regenerate Lesson", menuGlyph(RefreshCw)),
    ].filter(Boolean),
    [
      mode === "sentence" ? row("edit-sentence", "Edit Sentence", menuGlyph(SquarePen)) : null,
      row("edit-lesson", "Edit Lesson", menuGlyph(SquarePen)),
    ].filter(Boolean),
    [
      row("course", "Course", menuGlyph(BookOpen), { trailing: { type: "chevron" }, sub: courseItems }),
      ...playlists.map((title) => row(`remove-${title}`, `Remove from ${title}`, menuGlyph(ListX), {
        danger: true,
        keepOpen: true,
        onClick: () => togglePlaylist(title),
      })),
      row("playlist", "Add to Playlist", menuGlyph(ListPlus), { trailing: { type: "chevron" }, sub: playlistItems }),
      row("download", "Download & Print", menuGlyph(Download), { trailing: { type: "chevron" }, sub: downloadItems }),
    ],
    [
      row("settings", "Settings", menuGlyph(Settings), { onClick: onOpenSettings }),
      row("statistics", "Statistics", menuGlyph(ChartColumn)),
      row("help", "Help", menuGlyph(CircleHelp), { trailing: { type: "chevron" }, sub: helpItems }),
    ],
  ];

  const submenus = {
    course: ["Course", courseItems],
    playlist: ["Add to Playlist", playlistItems],
    download: ["Download & Print", downloadItems],
    help: ["Help", helpItems],
  };
  const drillParent = submenus[drill];
  const openSubmenu = submenus[openSub];

  function onMenuKeyDown(event) {
    const current = event.target.closest(".reader-menu-item");
    if (!current || !menuRef.current?.contains(current)) return;
    const inSub = Boolean(current.closest(".reader-submenu"));
    const scope = inSub ? current.closest(".reader-submenu") : menuRef.current;
    const list = [...scope.querySelectorAll(".reader-menu-item")].filter((item) => (
      inSub ? item.closest(".reader-submenu") === scope : !item.closest(".reader-submenu")
    ));
    const index = list.indexOf(current);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = event.key === "ArrowDown" ? (index + 1) % list.length : (index - 1 + list.length) % list.length;
      list[next]?.focus();
      return;
    }
    if (mobile && event.key === "Escape" && drill) {
      event.preventDefault();
      event.stopPropagation();
      const id = drill;
      setDrill(null);
      requestAnimationFrame(() => menuRef.current?.querySelector(`[data-sub="${id}"] .reader-menu-item`)?.focus());
      return;
    }
    if (!mobile && event.key === "ArrowLeft" && !inSub && current.closest("[data-sub]")) {
      event.preventDefault();
      chooseSubmenu(current.closest("[data-sub]").dataset.sub);
      return;
    }
    if (!mobile && inSub && (event.key === "ArrowRight" || event.key === "Escape")) {
      event.preventDefault();
      event.stopPropagation();
      const parent = openSub;
      setOpenSub(null);
      requestAnimationFrame(() => menuRef.current?.querySelector(`[data-sub="${parent}"] > .reader-menu-item`)?.focus());
    }
  }

  const header = (
    <div className="reader-menu-header">
      <button type="button" className="reader-menu-nav" aria-label="Previous lesson">
        <ChevronLeft size={16} strokeWidth={1.5} absoluteStrokeWidth />
      </button>
      <button type="button" className="reader-menu-lesson">
        <img src={thumbnail} alt="" width={36} height={36} />
        <span>
          <strong>Mehrere Sprachen auf einmal lernen?! Wie lange jeden Tag lernen?</strong>
          <em><span>YouTube auf Deutsch</span><span>(3/5)</span></em>
        </span>
      </button>
      <button type="button" className="reader-menu-nav" aria-label="Next lesson">
        <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth />
      </button>
    </div>
  );

  const menu = (
    <div
      ref={menuRef}
      className={`reader-menu${mobile ? " is-sheet" : ""}`}
      role="menu"
      aria-label="Reader options"
      onMouseMove={onMenuMove}
      onMouseLeave={onMenuLeave}
      onKeyDown={onMenuKeyDown}
    >
      {mobile ? <PlayerDragHandle label="Close menu" onDragDown={onClose} /> : null}
      {mobile && drillParent ? (
        <>
          <div className="reader-menu-group">
            <div className="reader-menu-row">
              <button type="button" className="reader-menu-item is-back" onClick={() => setDrill(null)}>
                <ChevronLeft size={18} strokeWidth={1.5} absoluteStrokeWidth />
                <span>{drillParent[0]}</span>
              </button>
            </div>
          </div>
          <div className="reader-menu-divider" />
          <div className="reader-menu-group">{drillParent[1]}</div>
        </>
      ) : (
        <>
          {header}
          {mobile ? groups.map((items, index) => (
            <div key={items[0]?.key || index}>
              {index > 0 ? <div className="reader-menu-divider" /> : null}
              <div className="reader-menu-group">{items}</div>
            </div>
          )) : (
            <div className="reader-menu-scroll">
              {groups.map((items, index) => (
                <div key={items[0]?.key || index}>
                  {index > 0 ? <div className="reader-menu-divider" /> : null}
                  <div className="reader-menu-group">{items}</div>
                </div>
              ))}
            </div>
          )}
          {!mobile && openSubmenu ? (
            <div className="reader-submenu" role="menu" aria-label={openSubmenu[0]}>
              <div className="reader-menu-group">{openSubmenu[1]}</div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );

  if (mobile) {
    return createPortal(
      <>
        <button type="button" className="reader-menu-scrim" aria-label="Close menu" onClick={onClose} />
        {menu}
      </>,
      document.body,
    );
  }
  return menu;
}

function PlayerOptionsMenu({
  loopAudio,
  onLoopAudio,
  showLoop,
  autoAdvance,
  onAutoAdvance,
  showSpeed,
  showTimer,
  theater,
  onTheater,
  showTheater,
  layoutSideBySide,
  onChangeLayout,
  showLayout,
  syncText,
  onSyncText,
  onOpenLynx,
  onClose,
}) {
  const mobile = useIsMobile();
  const showView = showLayout || showTheater;
  const menu = (
    <div className={`reader-menu player-menu${mobile ? " is-sheet" : ""}`} role="menu">
      {mobile ? <PlayerDragHandle label="Close menu" onDragDown={onClose} /> : null}
      <div className="reader-menu-header">
        <div className="reader-menu-lesson">
          <img src={thumbnail} alt="" width={36} height={36} />
          <span>
            <strong>Mehrere Sprachen auf einmal lernen?! Wie lange jeden Tag lernen?</strong>
            <em><span>YouTube auf Deutsch</span><span>(3/5)</span></em>
          </span>
        </div>
      </div>
      <div className="reader-menu-group">
        {showSpeed ? (
          <MenuRow icon={<Gauge size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Playback Speed">
            <span className="reader-menu-meta">1x</span>
          </MenuRow>
        ) : null}
        {showTimer ? (
          <MenuRow icon={<Timer size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Timer">
            <span className="reader-menu-meta">None</span>
          </MenuRow>
        ) : null}
        {showLoop ? (
          <MenuRow icon={<Repeat2 size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Loop Audio" onClick={onLoopAudio}>
            <span className={`menu-toggle${loopAudio ? " is-on" : ""}`} aria-hidden="true"><span /></span>
          </MenuRow>
        ) : null}
        <MenuRow icon={<StepForward size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Auto-advance" onClick={onAutoAdvance}>
          <span className={`menu-toggle${autoAdvance ? " is-on" : ""}`} aria-hidden="true"><span /></span>
        </MenuRow>
      </div>
      {showView ? (
        <>
          <div className="reader-menu-divider" />
          <div className="reader-menu-group">
            {showLayout ? (
              <MenuRow icon={<Columns2 size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Layout" onClick={() => onChangeLayout(!layoutSideBySide)}>
                <span className="reader-menu-meta">{layoutSideBySide ? "Landscape" : "Vertical"}</span>
              </MenuRow>
            ) : null}
            {showTheater ? (
              <MenuRow icon={theater ? <Minimize size={16} strokeWidth={1.5} absoluteStrokeWidth /> : <Maximize size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Theater mode" onClick={onTheater}>
                <span className={`menu-toggle${theater ? " is-on" : ""}`} aria-hidden="true"><span /></span>
              </MenuRow>
            ) : null}
          </div>
        </>
      ) : null}
      <div className="reader-menu-divider" />
      <div className="reader-menu-group">
        <MenuRow icon={<Captions size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Sync text with audio" onClick={onSyncText}>
          <span className={`menu-toggle${syncText ? " is-on" : ""}`} aria-hidden="true"><span /></span>
        </MenuRow>
        <MenuRow icon={<Settings size={16} strokeWidth={1.5} absoluteStrokeWidth />} label="Settings" />
        <MenuRow icon={<img src={lynxIcon} alt="" width={16} height={16} />} label="Ask Lynx AI" onClick={onOpenLynx} />
      </div>
    </div>
  );
  if (mobile) {
    return createPortal(
      <>
        <button type="button" className="reader-menu-scrim" aria-label="Close menu" onClick={onClose} />
        {menu}
      </>,
      document.body,
    );
  }
  return menu;
}

const TEXT_SIZES = [14, 16, 18, 20, 22, 24, 26, 28, 30, 36];
const DEFAULT_TEXT_LEVEL = TEXT_SIZES.indexOf(18);

function textSizeStepsBelow(level, steps) {
  const index = level - steps;
  if (index >= 0) return TEXT_SIZES[index];
  return TEXT_SIZES[0] + index * 2;
}

function translationSizeFor(level) {
  return textSizeStepsBelow(level, 1);
}

function listTextSize(level, stepsBelow, min, max) {
  return Math.min(max, Math.max(min, textSizeStepsBelow(level, stepsBelow)));
}

function ThemeMenu({ theme, onTheme, font, onFont, textSize, onTextSize, onClose }) {
  const mobile = useIsMobile();
  const menu = (
    <div className={`theme-menu${mobile ? " is-sheet" : ""}`} role="menu">
      {mobile ? <PlayerDragHandle label="Close menu" onDragDown={onClose} /> : null}
      <section>
        <p>Background Color</p>
        <div className="theme-swatches">
          {THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`theme-swatch${theme === item.id ? " is-selected" : ""}`}
              style={{ background: item.color, borderColor: item.border }}
              aria-label={item.label}
              aria-pressed={theme === item.id}
              onClick={() => onTheme(item.id)}
            />
          ))}
          <button type="button" className={`theme-swatch is-system${theme === "system" ? " is-selected" : ""}`} aria-label="System" aria-pressed={theme === "system"} onClick={() => onTheme("system")}>
            <Contrast size={24} strokeWidth={1.5} absoluteStrokeWidth />
          </button>
        </div>
      </section>
      <div className="reader-menu-divider" />
      <section>
        <p>Text Size</p>
        <div className="theme-size">
          <span>A</span>
          <input
            type="range"
            min="0"
            max={TEXT_SIZES.length - 1}
            step="1"
            value={textSize}
            aria-label="Text size"
            aria-valuemin={TEXT_SIZES[0]}
            aria-valuemax={TEXT_SIZES[TEXT_SIZES.length - 1]}
            aria-valuenow={TEXT_SIZES[textSize]}
            aria-valuetext={`${TEXT_SIZES[textSize]} pixels`}
            style={{ "--size": `${(textSize / (TEXT_SIZES.length - 1)) * 100}%` }}
            onChange={(event) => onTextSize(event.currentTarget.valueAsNumber)}
          />
          <span>A</span>
        </div>
      </section>
      <div className="reader-menu-divider" />
      <section>
        <p>Font Style</p>
        <div className="theme-fonts">
          {FONT_STYLES.map(([family, weight, label]) => (
            <button
              key={label}
              type="button"
              className={font === label ? "is-selected" : undefined}
              style={{ fontFamily: family, fontWeight: weight }}
              aria-pressed={font === label}
              onClick={() => onFont(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
  if (mobile) return createPortal(menu, document.body);
  return menu;
}

function wordClassName(token) {
  if (token.kind === "lingq") return `word word-lingq word-lingq-${token.level}`;
  return `word word-${token.kind}`;
}

function PlayerDragHandle({ onDragUp, onDragDown, label }) {
  const drag = useRef(null);

  function onPointerDown(event) {
    if (event.button !== 0) return;
    drag.current = { y: event.clientY, handled: false };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic pointer events cannot capture.
    }
  }

  function onPointerMove(event) {
    const current = drag.current;
    if (!current || current.handled) return;
    const delta = event.clientY - current.y;
    if (delta <= -40 && onDragUp) {
      current.handled = true;
      onDragUp();
    } else if (delta >= 40 && onDragDown) {
      current.handled = true;
      onDragDown();
    }
  }

  function onClick() {
    if (drag.current?.handled) {
      drag.current = null;
      return;
    }
    onDragDown?.();
  }

  return (
    <button
      type="button"
      className="player-drag-handle"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onClick={onClick}
    />
  );
}

function TermStatusMenu({ anchorKey, status, onStatus, onClose }) {
  const menuRef = useRef(null);
  const [pos, setPos] = useState(null);

  useLayoutEffect(() => {
    const button = document.querySelector(`[data-term-status="${anchorKey}"]`);
    const menu = menuRef.current;
    if (!button || !menu) return;
    const trigger = button.getBoundingClientRect();
    const width = menu.offsetWidth;
    const height = menu.offsetHeight;
    let left = trigger.right + 8;
    if (left + width > window.innerWidth - 8) left = Math.max(8, trigger.left - 8 - width);
    let top = trigger.top;
    if (top + height > window.innerHeight - 8) top = Math.max(8, window.innerHeight - 8 - height);
    setPos({ top, left });
  }, [anchorKey, status]);

  useEffect(() => {
    function onPointerDown(event) {
      if (menuRef.current?.contains(event.target)) return;
      if (event.target.closest?.(`[data-term-status="${anchorKey}"]`)) return;
      onClose();
    }
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onClose);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onClose);
    };
  }, [anchorKey, onClose]);

  return (
    <div
      ref={menuRef}
      className="widget-status-menu is-fixed"
      data-placed={pos ? "true" : "false"}
      role="menu"
      aria-label="Word status"
      style={pos ? { top: pos.top, left: pos.left } : { top: 0, left: 0 }}
      onPointerDown={(event) => event.stopPropagation()}
    >
      {WORD_BAR_STATUSES.map((item) => (
        <StatusButton
          key={item}
          status={item}
          label
          state={item === status ? "focus" : "default"}
          onClick={() => onStatus(item)}
        />
      ))}
    </div>
  );
}

const AUDIO_DURATION = 20 * 60 + 45;

function scrollUnitTime(startIndex) {
  const lengths = PARAGRAPHS.map((text) => text.length);
  const total = lengths.reduce((sum, length) => sum + length, 0) || 1;
  const before = lengths.slice(0, startIndex).reduce((sum, length) => sum + length, 0);
  return (before / total) * AUDIO_DURATION;
}

function scrollUnitForTime(layout, time) {
  const units = layout === "paragraphs"
    ? PARAGRAPH_GROUPS
    : PARAGRAPHS.map((_, index) => [index]);
  let match = units[0][0];
  for (const indexes of units) {
    if (scrollUnitTime(indexes[0]) <= time) match = indexes[0];
    else break;
  }
  return match;
}

function contentTopWithin(node, root) {
  let top = 0;
  let current = node;
  while (current && current !== root) {
    top += current.offsetTop;
    const parent = current.offsetParent;
    if (!parent || parent === current) break;
    current = parent;
  }
  return top;
}

function formatAudioTime(seconds) {
  const rounded = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(rounded / 60);
  const remain = rounded % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remain).padStart(2, "0")}`;
}

function AudioTimeline({ time, duration, scrubbing, onScrub, onScrubbing }) {
  const trackRef = useRef(null);
  const scrubbingRef = useRef(false);
  const [hoverTime, setHoverTime] = useState(null);

  function timeAt(clientX) {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect?.width) return null;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return ratio * duration;
  }

  function preview(event) {
    const next = timeAt(event.clientX);
    if (next == null) return;
    if (window.matchMedia("(min-width: 768px)").matches) setHoverTime(next);
    if (!scrubbingRef.current) return;
    onScrub(next);
  }

  function beginScrub(event) {
    scrubbingRef.current = true;
    onScrubbing(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* Pointer capture needs a real pointer. */
    }
    preview(event);
  }

  function endScrub(event) {
    if (!scrubbingRef.current) return;
    scrubbingRef.current = false;
    onScrubbing(false);
    const rect = trackRef.current?.getBoundingClientRect();
    const outside = !rect
      || event.clientX < rect.left
      || event.clientX > rect.right
      || event.clientY < rect.top - 12
      || event.clientY > rect.bottom + 12;
    if (outside) setHoverTime(null);
  }

  function onKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    onScrubbing(true);
    const delta = event.key === "ArrowRight" ? 5 : -5;
    onScrub(Math.min(duration, Math.max(0, time + delta)));
  }

  return (
    <div className={`audio-bar-timeline${scrubbing ? " is-scrubbing" : ""}`}>
      <div className="audio-bar-float-times">
        <span>{formatAudioTime(time)}</span>
        <span>{formatAudioTime(duration)}</span>
      </div>
      <div
        className="audio-bar-progress"
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Audio progress"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={Math.round(time)}
        aria-valuetext={`${formatAudioTime(time)} of ${formatAudioTime(duration)}`}
        onPointerDown={beginScrub}
        onPointerEnter={preview}
        onPointerMove={preview}
        onPointerLeave={() => {
          if (!scrubbingRef.current) setHoverTime(null);
        }}
        onPointerUp={endScrub}
        onPointerCancel={endScrub}
        onKeyDown={onKeyDown}
        onKeyUp={() => onScrubbing(false)}
        onBlur={() => onScrubbing(false)}
      >
        <span className="audio-bar-fill" style={{ width: `${(time / duration) * 100}%` }} />
        {hoverTime != null && hoverTime > time ? (
          <span
            className="audio-bar-seek-preview"
            style={{
              left: `${(time / duration) * 100}%`,
              width: `${((hoverTime - time) / duration) * 100}%`,
            }}
          />
        ) : null}
      </div>
      <div
        className="audio-bar-hover-tip"
        style={{
          "--playhead": `${(time / duration) * 100}%`,
          "--hover": `${((hoverTime ?? time) / duration) * 100}%`,
        }}
        aria-hidden="true"
      >
        <span className="audio-bar-thumb" />
        <span className="audio-bar-hover-label">{formatAudioTime(hoverTime ?? time)}</span>
      </div>
      <div className="audio-bar-edge-times" aria-hidden="true">
        <span>{formatAudioTime(0)}</span>
        <span>{formatAudioTime(duration)}</span>
      </div>
    </div>
  );
}

const PLAYBACK_DROP_ORDER = ["loop", "speed", "timer", "advance", "layout", "theater"];

function fitPlaybackActions(row, hasVideo) {
  if (!row || getComputedStyle(row).display === "none") return null;
  const left = row.querySelector(".audio-bar-leading, .audio-bar-side.is-left");
  const right = row.querySelector(".audio-bar-trailing, .audio-bar-side.is-right");
  if (!left || !right) return null;
  const buttons = PLAYBACK_DROP_ORDER
    .filter((id) => id !== "theater" || hasVideo)
    .map((id) => row.querySelector(`[data-playback="${id}"]`))
    .filter(Boolean);
  buttons.forEach((button) => {
    button.hidden = false;
  });
  const hidden = [];
  const centered = row.classList.contains("is-centered");
  const light = row.classList.contains("is-light");
  const lightGap = () => {
    const center = row.querySelector(".audio-bar-center");
    const leftSide = row.querySelector(".audio-bar-side.is-left");
    if (!center || !leftSide) return 0;
    return (row.clientWidth - center.offsetWidth) / 2 - leftSide.offsetWidth;
  };
  for (const button of buttons) {
    if (light) {
      if (lightGap() >= 24) break;
    } else {
      const used = centered
        ? [".audio-bar-side.is-left .audio-bar-edge-tools", ".audio-bar-side.is-left .audio-bar-beside", ":scope > .audio-bar-pause", ".audio-bar-side.is-right .audio-bar-beside", ".audio-bar-side.is-right .audio-bar-edge-tools"]
          .reduce((sum, selector) => sum + (row.querySelector(selector)?.offsetWidth ?? 0), 0)
        : left.offsetWidth + right.offsetWidth;
      if (row.clientWidth - used >= (centered ? 32 : 8)) break;
    }
    button.hidden = true;
    hidden.push(button.dataset.playback);
  }
  return hidden;
}

function ReviewFilterPopover({ anchorRef, children }) {
  const [pos, setPos] = useState(null);

  useLayoutEffect(() => {
    function place() {
      const button = anchorRef.current;
      if (!button) return;
      const rect = button.getBoundingClientRect();
      const width = 380;
      const top = rect.bottom + 8;
      const left = Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8));
      const maxHeight = Math.max(240, Math.min(560, window.innerHeight - top - 8));
      setPos({ top, left, maxHeight });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [anchorRef]);

  if (!pos) return null;
  return createPortal(
    <div className="review-filter-popover" style={{ top: pos.top, left: pos.left, maxHeight: pos.maxHeight }}>
      {children}
    </div>,
    document.body,
  );
}

function ReviewFilterSheet({ tall, onExpand, onCollapse, onClose, children }) {
  return createPortal(
    <div className="review-filter-sheet-layer">
      <button type="button" className="review-filter-scrim" aria-label="Close filters" onClick={onClose} />
      <div className={`review-filter-sheet${tall ? " is-tall" : ""}`} role="dialog" aria-modal="true" aria-label="Filter">
        <PlayerDragHandle
          label={tall ? "Collapse filters" : "Close filters"}
          onDragUp={onExpand}
          onDragDown={tall ? onCollapse : onClose}
        />
        {children}
      </div>
    </div>,
    document.body,
  );
}

function ReviewToggle({ listView, iconSize, onList, onReview }) {
  return (
    <div className="review-card-toggle" role="tablist" aria-label="Review display">
      <button
        type="button"
        role="tab"
        aria-label="Vocabulary List"
        aria-selected={listView}
        className={listView ? "is-on" : ""}
        onClick={onList}
      >
        <List size={iconSize} strokeWidth={1.5} absoluteStrokeWidth />
      </button>
      <button
        type="button"
        role="tab"
        aria-label="Review"
        aria-selected={!listView}
        className={listView ? "" : "is-on"}
        onClick={onReview}
      >
        <FileCheck size={iconSize} strokeWidth={1.5} absoluteStrokeWidth />
      </button>
    </div>
  );
}

function morphAccumulator(update) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") {
    update();
    return;
  }
  try {
    document.startViewTransition(() => {
      flushSync(update);
    });
  } catch {
    update();
  }
}

function wordKey(item) {
  if (!item) return null;
  if (item.phrase) return `phrase:${item.phrase.savedId ?? item.phrase.text}:${item.paragraphIndex}:${item.tokenIndex}`;
  return `${item.paragraphIndex}:${item.tokenIndex}`;
}

export default function Reader() {
  const textRef = useRef(null);
  const theaterScopeRef = useRef(null);
  const theaterMotion = useRef(0);
  const termsRef = useRef(null);
  const footerRef = useRef(null);
  const pressRef = useRef({ suppressClick: false });
  const scrollSeekLock = useRef(false);
  const revealTermRef = useRef(null);
  const wordPopupOpenRef = useRef(false);
  const phraseIdRef = useRef(1);
  const [lesson, setLesson] = useState(LESSON);
  const [active, setActive] = useState(null);
  const [phrasePick, setPhrasePick] = useState(null);
  const [savedPhrases, setSavedPhrases] = useState([]);
  const [snackbar, setSnackbar] = useState(null);
  const [passedKeys, setPassedKeys] = useState(loadPassed);
  const [tickerCount, setTickerCount] = useState(null);
  const [tickerLeaving, setTickerLeaving] = useState(null);
  const [accumulatorPrefs, setAccumulatorPrefs] = useState(loadPrefs);
  const [lessonCoins, setLessonCoins] = useState(0);
  const [blueCoins, setBlueCoins] = useState(0);
  const [blueCoinTerms, setBlueCoinTerms] = useState(0);
  const [progressPrompt, setProgressPrompt] = useState(null);
  const [moveChoice, setMoveChoice] = useState(null);
  const [listEdited, setListEdited] = useState(false);
  const [termsList, setTermsList] = useState(null);
  const [readerSettings, setReaderSettings] = useState(false);
  const [fullStatusBar, setFullStatusBar] = useState(true);
  const [autoLingq, setAutoLingq] = useState(true);
  const [celebration, setCelebration] = useState(null);
  const [exitHint, setExitHint] = useState(false);
  const [swipeSeen, setSwipeSeen] = useState(loadSwipeSeen);
  const passedRef = useRef(passedKeys);
  const tickerCountRef = useRef(null);
  const tickerTargetRef = useRef(0);
  const tickerTimersRef = useRef([]);
  const prefsRef = useRef(accumulatorPrefs);
  const phrasesRef = useRef([]);
  const pageBlueRef = useRef(new Map());
  const sentenceBlueRef = useRef(new Map());
  const prevPageRef = useRef(0);
  const prevSentenceRef = useRef(1);
  const passRef = useRef(() => {});
  const listEnding = useRef(false);
  const coinsAtFinishRef = useRef(0);
  const movedAtFinishRef = useRef(false);
  const celebrationTimerRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [videoHovered, setVideoHovered] = useState(false);
  const [videoChrome, setVideoChrome] = useState(true);
  const [playerShown, setPlayerShown] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [theater, setTheater] = useState(false);
  const [split, setSplit] = useState(false);
  const [theaterLine, setTheaterLine] = useState(null);
  const [theaterView, setTheaterView] = useState(null);
  const [lessonType, setLessonType] = useState("video");
  const [inPlaylist, setInPlaylist] = useState(true);
  const [playerLayout, setPlayerLayout] = useState("light");
  const [skipBack, setSkipBack] = useState(5);
  const [skipForward, setSkipForward] = useState(5);
  const [media, setMedia] = useState("video");
  const [videoClosed, setVideoClosed] = useState(false);
  const [playMenu, setPlayMenu] = useState(false);
  const lessonHasVideo = lessonType !== "audio";
  const [demoSettings, setDemoSettings] = useState(false);
  const [mode, setMode] = useState("page");
  const [sentenceIndex, setSentenceIndex] = useState(1);
  const [showTranslation, setShowTranslation] = useState(false);
  const [sentencePeek, setSentencePeek] = useState(false);
  const [showDictionary, setShowDictionary] = useState(false);
  const [textLayout, setTextLayout] = useState("paragraphs");
  const [modeMenu, setModeMenu] = useState(false);
  const [chromeMenu, setChromeMenu] = useState(null);
  const [playerMenu, setPlayerMenu] = useState(false);
  const desktopPlayerRef = useRef(null);
  const playbackFitTheater = useRef(theater);
  const [droppedPlayback, setDroppedPlayback] = useState([]);
  const wide = useIsWide();

  useLayoutEffect(() => {
    const row = desktopPlayerRef.current;
    if (!row) return undefined;

    const reading = row.querySelector(".audio-bar-reading");
    const theaterChanged = playbackFitTheater.current !== theater;
    playbackFitTheater.current = theater;
    let holding = theaterChanged && !!reading;
    const fit = () => {
      if (holding) return;
      const hidden = fitPlaybackActions(row, lessonHasVideo);
      if (!hidden) return;
      setDroppedPlayback((current) => (
        current.length === hidden.length && current.every((id, index) => id === hidden[index])
          ? current
          : hidden
      ));
    };

    let timer = 0;
    const release = () => {
      if (!holding) return;
      holding = false;
      window.clearTimeout(timer);
      fit();
    };
    const onReadingEnd = (event) => {
      if (event.target !== reading || event.propertyName !== "width") return;
      release();
    };
    if (holding) {
      reading.addEventListener("transitionend", onReadingEnd);
      timer = window.setTimeout(release, 420);
    } else {
      fit();
    }
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    window.addEventListener("resize", fit);
    return () => {
      window.clearTimeout(timer);
      reading?.removeEventListener("transitionend", onReadingEnd);
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [playerOpen, lessonHasVideo, theater, wide, mode, inPlaylist, playerLayout]);
  const [audioTime, setAudioTime] = useState(3 * 60 + 30);
  const [playlistLesson, setPlaylistLesson] = useState(1);
  const [revealPlaying, setRevealPlaying] = useState(0);
  const [pageFill, setPageFill] = useState(null);
  const [playingOutOfView, setPlayingOutOfView] = useState(false);
  const [syncPointsUp, setSyncPointsUp] = useState(false);
  const [syncAnchor, setSyncAnchor] = useState(null);
  const syncAnchorLock = useRef(false);
  const [scrubbing, setScrubbing] = useState(false);
  const [loopAudio, setLoopAudio] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [syncText, setSyncText] = useState(true);
  const [theme, setTheme] = useState("light");
  const [fontStyle, setFontStyle] = useState("Rubik Original");
  const [textSize, setTextSize] = useState(DEFAULT_TEXT_LEVEL);
  const [sidePanel, setSidePanel] = useState(false);
  const [cover, setCover] = useState(null);
  const coverTimer = useRef(null);
  const coverGen = useRef(0);
  const [panelTabs, setPanelTabs] = useState(false);
  const [panelTab, setPanelTab] = useState("review");
  const [panelVisible, setPanelVisible] = useState(false);
  const [panelMemory, setPanelMemory] = useState(null);
  const panelWordKey = useRef(null);
  const [lynxOpen, setLynxOpen] = useState(false);
  const [lynxOverlay, setLynxOverlay] = useState(false);
  const [lynxReturns, setLynxReturns] = useState(false);
  const [reviewCardMenu, setReviewCardMenu] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [reviewCard, setReviewCard] = useState(null);
  const [pinnedReviewScope, setPinnedReviewScope] = useState(null);
  const frozenScope = useRef(false);
  const reviewScopeStale = useRef(false);
  const [scopeEpoch, setScopeEpoch] = useState(0);
  const [reviewFilters, setReviewFilters] = useState(defaultFilters);
  const [reviewFilterOpen, setReviewFilterOpen] = useState(false);
  const [filterSheetTall, setFilterSheetTall] = useState(false);
  const reviewFilterButtonRef = useRef(null);
  const [reviewScopeKey, setReviewScopeKey] = useState(null);
  const reviewTerms = useMemo(
    () => reviewTermsFrom(lesson, savedPhrases, reviewScopeKey == null ? null : new Set(reviewScopeKey.split(",").filter(Boolean))),
    [lesson, savedPhrases, reviewScopeKey],
  );
  const reviewWords = useMemo(
    () => reviewWordsFrom(reviewTerms, withoutActivityLocked(reviewFilters)),
    [reviewTerms, reviewFilters],
  );
  const [reviewDocked, setReviewDocked] = useState(false);
  const [reviewEdit, setReviewEdit] = useState(false);
  const [wordOverReview, setWordOverReview] = useState(false);
  const [wordOverLynx, setWordOverLynx] = useState(false);
  const [reviewSuspended, setReviewSuspended] = useState(false);
  const [reviewOverlay, setReviewOverlay] = useState(false);
  const [reviewReturns, setReviewReturns] = useState(false);
  const [reviewDockHost, setReviewDockHost] = useState(null);
  const [lynxDockHost, setLynxDockHost] = useState(null);
  const [lynxPortalNode] = useState(() => {
    const node = document.createElement("div");
    node.className = "lynx-portal";
    return node;
  });
  const [reviewPortalNode] = useState(() => {
    const node = document.createElement("div");
    node.className = "review-portal";
    return node;
  });
  const [reviewListView, setReviewListView] = useState(false);
  const [showMini, setShowMini] = useState(false);
  const [termMenu, setTermMenu] = useState(null);
  const [termPulse, setTermPulse] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageStarts, setPageStarts] = useState(null);
  const [atScrollEnd, setAtScrollEnd] = useState(false);
  const mobile = useIsMobile();
  const roomy = useMinWidth(1400);

  const lessonRef = useRef(lesson);
  lessonRef.current = lesson;
  passedRef.current = passedKeys;
  prefsRef.current = accumulatorPrefs;
  phrasesRef.current = savedPhrases;
  const lessonContentRef = useRef("");
  const lessonContent = lesson.map((paragraph) => paragraph.map((token) => token.value).join("")).join("\n");
  const modeRef = useRef(mode);
  if (lessonContentRef.current !== lessonContent || modeRef.current !== mode) {
    lessonContentRef.current = lessonContent;
    modeRef.current = mode;
    if (pageStarts !== null) setPageStarts(null);
    if (pageIndex !== 0) setPageIndex(0);
  }
  const textSizeRef = useRef(textSize);
  if (textSizeRef.current !== textSize) {
    textSizeRef.current = textSize;
    if (pageStarts !== null) setPageStarts(null);
  }
  const playerLayoutRef = useRef(playerOpen);
  if (playerLayoutRef.current !== playerOpen) {
    playerLayoutRef.current = playerOpen;
    if (pageStarts !== null) setPageStarts(null);
  }
  const sentenceCursor = useRef(sentenceIndex);
  if (sentenceCursor.current !== sentenceIndex) {
    sentenceCursor.current = sentenceIndex;
    if (sentencePeek) setSentencePeek(false);
  }
  const sentenceShowsTranslation = sentencePeek;
  const translationRef = useRef(showTranslation);
  if (translationRef.current !== showTranslation) {
    translationRef.current = showTranslation;
    if (pageStarts !== null) setPageStarts(null);
  }
  const textLayoutRef = useRef(textLayout);
  if (textLayoutRef.current !== textLayout) {
    textLayoutRef.current = textLayout;
    if (pageStarts !== null) setPageStarts(null);
  }
  const pageFrameRef = useRef("");
  const pageFrameKey = `${playerOpen}|${media}|${videoClosed}|${split}`;
  if (pageFrameRef.current !== pageFrameKey) {
    pageFrameRef.current = pageFrameKey;
    if (pageStarts !== null) setPageStarts(null);
  }

  useLayoutEffect(() => {
    if (mode !== "page" || pageStarts !== null || !textRef.current) return;
    const nodes = [...textRef.current.querySelectorAll("[data-page-paragraph]")];
    if (!nodes.length) return;
    const box = getComputedStyle(textRef.current);
    const limit = textRef.current.clientHeight - (parseFloat(box.paddingTop) || 0) - (parseFloat(box.paddingBottom) || 0);
    if (limit <= 0) return;
    const lineBoxes = (node) => {
      const style = getComputedStyle(node);
      const lineHeight = parseFloat(style.lineHeight);
      const top = node.offsetTop;
      const padTop = parseFloat(style.paddingTop) || 0;
      const padBottom = parseFloat(style.paddingBottom) || 0;
      const contentHeight = Math.max(0, node.offsetHeight - padTop - padBottom);
      if (!lineHeight) return [{ top, bottom: top + node.offsetHeight }];
      const count = Math.max(1, Math.round(contentHeight / lineHeight));
      return Array.from({ length: count }, (_, index) => {
        const lineTop = top + padTop + index * lineHeight;
        return {
          top: index === 0 ? top : lineTop,
          bottom: lineTop + lineHeight + (index === count - 1 ? padBottom : 0),
        };
      });
    };
    const sentences = nodes.map((node) => {
      const original = showTranslation ? node.querySelector(":scope > p:not(.sentence-translation)") : node;
      const lines = lineBoxes(original || node);
      const shell = original !== node && node.classList.contains("scroll-play-target") ? getComputedStyle(node) : null;
      const shellPadTop = shell ? parseFloat(shell.paddingTop) || 0 : 0;
      const shellPadBottom = shell ? parseFloat(shell.paddingBottom) || 0 : 0;
      if (shell && lines.length) lines[0].top -= shellPadTop;
      const translation = showTranslation ? node.querySelector(":scope > .sentence-translation") : null;
      const translationTop = translation ? translation.offsetTop : lines[lines.length - 1].bottom;
      const translationBottom = translation
        ? translation.offsetTop + translation.offsetHeight + shellPadBottom
        : translationTop;
      const translationLine = translation ? (parseFloat(getComputedStyle(translation).lineHeight) || 20) : 0;
      return { lines, translationTop, translationBottom, translationLine };
    });
    const lines = sentences.flatMap((sentence, sentenceIndex) => sentence.lines.map((line, lineIndex) => ({
      ...line,
      sentenceIndex,
      isLast: lineIndex === sentence.lines.length - 1,
    })));
    // The translation starts under its sentence. A translation long enough to be cut off
    // continues on the next page. The break moves earlier only so that start can fit.
    const breakTopFor = (line, pageTop, pageLimit) => {
      if (line.top <= pageTop + 0.5) return null;
      if (line.bottom - pageTop > pageLimit + 0.5) return line.top;
      if (!line.isLast || !showTranslation) return null;
      const sentence = sentences[line.sentenceIndex];
      const startFits = sentence.translationTop + sentence.translationLine - pageTop <= pageLimit + 0.5;
      if (!startFits) {
        const fitting = [...sentence.lines].reverse().find((candidate) => (
          sentence.translationTop + sentence.translationLine - candidate.top <= pageLimit + 0.5 && candidate.top > pageTop + 0.5
        ));
        return fitting ? fitting.top : line.top;
      }
      if (sentence.translationBottom - pageTop > pageLimit + 0.5) return pageTop + pageLimit;
      return null;
    };
    const starts = [0];
    let pageTop = 0;
    lines.forEach((line) => {
      const breakTop = breakTopFor(line, pageTop, limit);
      if (breakTop == null) return;
      starts.push(breakTop);
      pageTop = breakTop;
      let guard = 0;
      while (guard < 30) {
        guard += 1;
        const hanging = sentences.find((sentence) => (
          sentence.translationTop < pageTop - 0.5 && sentence.translationBottom > pageTop + limit + 0.5
        ));
        if (!hanging) break;
        starts.push(pageTop + limit);
        pageTop += limit;
      }
    });
    const contentBottom = (from) => sentences.reduce((bottom, sentence) => {
      const last = sentence.lines[sentence.lines.length - 1];
      if (last.top < from - 0.5) return bottom;
      return Math.max(bottom, sentence.translationBottom);
    }, from);
    const lessonBox = textRef.current.closest(".lesson-area")?.getBoundingClientRect();
    const textBox = textRef.current.getBoundingClientRect();
    const gapBelow = lessonBox ? Math.max(0, lessonBox.bottom - textBox.bottom) : 0;
    const finishOverlap = Math.max(0, COMPLETE_BLOCK - gapBelow);
    const lastLimit = Math.max(36, limit - finishOverlap);
    let safety = 0;
    while (safety < 30 && contentBottom(starts[starts.length - 1]) - starts[starts.length - 1] > lastLimit + 0.5) {
      safety += 1;
      const from = starts[starts.length - 1];
      const breakTop = lines.reduce((found, line) => found ?? breakTopFor(line, from, lastLimit), null);
      if (breakTop == null || breakTop <= from + 0.5) break;
      starts.push(breakTop);
    }
    setPageStarts(starts);
    setPageIndex((index) => Math.min(index, Math.max(0, starts.length - 1)));
  }, [mode, lesson, pageStarts, textSize]);

  useEffect(() => {
    if (mode !== "page") return undefined;
    const node = textRef.current;
    if (!node) return undefined;
    let lastHeight = node.clientHeight;
    let lastWidth = node.clientWidth;
    const observer = new ResizeObserver(() => {
      const nextHeight = node.clientHeight;
      const nextWidth = node.clientWidth;
      if (!nextHeight) return;
      if (Math.abs(nextHeight - lastHeight) < 1 && Math.abs(nextWidth - lastWidth) < 1) return;
      lastHeight = nextHeight;
      lastWidth = nextWidth;
      setPageStarts(null);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    const node = textRef.current;
    if (mode !== "scroll" || !node) {
      setAtScrollEnd(false);
      return undefined;
    }
    function update() {
      const remaining = node.scrollHeight - node.scrollTop - node.clientHeight;
      setAtScrollEnd(remaining <= 8);
    }
    update();
    node.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => {
      node.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [mode, lesson, playerOpen, playerShown]);

  function reviewIsOpen() {
    if (!reviewCard || reviewSuspended) return false;
    if (reviewDocked && !reviewOverlay && panelTabs && !panelVisible) return false;
    return true;
  }

  function scopeForOpen() {
    frozenScope.current = false;
    reviewScopeStale.current = false;
    setScopeEpoch((epoch) => epoch + 1);
    return pinnedReviewScope || reviewScopeForMode(mode);
  }

  function takeReviewScope() {
    if (!reviewScopeStale.current && reviewCard) return;
    reviewScopeStale.current = false;
    setReviewCard(scopeForOpen());
  }

  function releaseReviewHold() {
    reviewScopeStale.current = true;
    frozenScope.current = false;
  }

  function applyReviewFilters(next) {
    if (next.context !== reviewCard) {
      frozenScope.current = false;
      reviewScopeStale.current = false;
      setPinnedReviewScope(next.context);
      setScopeEpoch((epoch) => epoch + 1);
    }
    setReviewFilters(reviewListView ? cloneFilters(next) : mergeActivityFilters(reviewFilters, next));
    setReviewCard(next.context);
    setReviewFilterOpen(false);
  }

  function applyMode(next) {
    if (next === "sentence") setSentenceIndex(1);
    if (reviewIsOpen()) frozenScope.current = true;
    transition(() => {
      setMode(next);
      setReviewFilterOpen(false);
    });
  }

  useEffect(() => {
    if (mode !== "sentence") return;
    textRef.current?.scrollTo({ top: 0 });
  }, [mode, sentenceIndex, playerOpen, playerShown]);

  useLayoutEffect(() => {
    if (!termPulse || mode !== "sentence") return undefined;
    const scroller = textRef.current;
    const tile = termsRef.current?.querySelector(`[data-term-key="${termPulse.key}"]`);
    if (!scroller || !tile) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tileBox = tile.getBoundingClientRect();
    const scrollBox = scroller.getBoundingClientRect();
    if (tileBox.top < scrollBox.top + 8 || tileBox.bottom > scrollBox.bottom - 8) {
      const top = tileBox.top - scrollBox.top + scroller.scrollTop - 16;
      scroller.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    }
    tile.classList.remove("is-pulsing");
    void tile.offsetWidth;
    tile.classList.add("is-pulsing");
    const stop = () => tile.classList.remove("is-pulsing");
    tile.addEventListener("animationend", stop);
    return () => {
      tile.removeEventListener("animationend", stop);
      tile.classList.remove("is-pulsing");
    };
  }, [termPulse, mode]);

  function chooseMode(next) {
    setModeMenu(false);
    applyMode(next);
  }

  function dismissPlayer() {
    transition(() => {
      setPlayerMenu(false);
      setModeMenu(false);
      setPlayMenu(false);
      setPlayerOpen(false);
      setPlayerShown(false);
      setPlaying(false);
      setTheater(false);
      if (lessonHasVideo && media === "video") setVideoClosed(true);
      if (lessonType === "video") setMedia("video");
    });
  }

  function openPlayer() {
    setPlayerShown(true);
    setPlayerOpen(true);
    setModeMenu(false);
  }

  function collapsePlayer() {
    if (!mobile) {
      dismissPlayer();
      return;
    }
    if (!theater) {
      setPlayerOpen(false);
      return;
    }
    runTheater(() => {
      setPlayerOpen(false);
      setTheater(false);
    });
  }

  function measureContext(size) {
    const sample = textRef.current;
    const family = sample ? getComputedStyle(sample).fontFamily : "DM Sans, sans-serif";
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.font = `500 ${size}px ${family}`;
    return ctx;
  }

  function fitTranslation(text, maxWidth) {
    const ctx = measureContext(translationSizeFor(textSize));
    if (!ctx) return text;
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    for (const word of words) {
      const trial = line ? `${line} ${word}` : word;
      if (ctx.measureText(trial).width > maxWidth && line) {
        lines.push(line);
        if (lines.length >= 2) return lines.join(" ");
        line = word;
      } else {
        line = trial;
      }
    }
    if (line && lines.length < 2) lines.push(line);
    return lines.join(" ");
  }

  function sliceTranslation(tokens, start, end, translation) {
    const english = translation.split(/\s+/).filter(Boolean);
    if (!english.length) return "";
    const wordAt = [];
    tokens.forEach((token, index) => {
      if (token.type === "word") wordAt.push(index);
    });
    if (!wordAt.length) return "";
    const first = wordAt.findIndex((index) => index >= start);
    const fromWord = first === -1 ? wordAt.length : first;
    let toWord = fromWord;
    while (toWord < wordAt.length && wordAt[toWord] < end) toWord += 1;
    if (toWord <= fromWord) return "";
    const from = Math.round((fromWord / wordAt.length) * english.length);
    const to = Math.max(from + 1, Math.round((toWord / wordAt.length) * english.length));
    return english.slice(from, Math.min(english.length, to)).join(" ");
  }

  function theaterTranslation(line, end, maxWidth) {
    const tokens = lesson[line.paragraphIndex] || [];
    const aligned = sliceTranslation(tokens, line.start, end, sentenceFor(lesson, line.paragraphIndex, line.start).translation);
    return fitTranslation(aligned, maxWidth);
  }

  function captureTheaterLine() {
    const root = textRef.current;
    const scope = mode === "sentence" ? root?.querySelector(".sentence-original") : root;
    const words = scope ? [...scope.querySelectorAll("[data-word-id]")] : [];
    const bounds = scope?.getBoundingClientRect();
    let chosen = [];
    if (words.length && bounds) {
      const visible = words.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.bottom > bounds.top + 1 && rect.top < bounds.bottom - 1;
      });
      const pool = visible.length ? visible : words;
      const top = Math.min(...pool.map((el) => el.getBoundingClientRect().top));
      chosen = pool.filter((el) => Math.abs(el.getBoundingClientRect().top - top) < 8);
    }
    let paragraphIndex = 0;
    let start = 0;
    let end = 0;
    if (chosen.length) {
      const first = chosen[0].dataset.wordId.split("-").map(Number);
      const last = chosen[chosen.length - 1].dataset.wordId.split("-").map(Number);
      paragraphIndex = first[0];
      start = first[1];
      end = last[1] + 1;
      const tokens = lesson[paragraphIndex];
      if (tokens?.[end]?.type === "text") end += 1;
    } else {
      const tokens = lesson[0] || [];
      let chars = 0;
      for (const token of tokens) {
        chars += token.value.length;
        end += 1;
        if (chars > 72) break;
      }
    }
    return { paragraphIndex, start, end };
  }

  function chooseLayout(sideBySide) {
    setSplit(sideBySide);
  }

  function toggleTheater() {
    if (theater) {
      runTheater(() => {
        setPlayerMenu(false);
        setTheater(false);
      });
      return;
    }
    const line = captureTheaterLine();
    runTheater(() => {
      setTheaterLine(line);
      setPlayerMenu(false);
      setModeMenu(false);
      setMedia("video");
      setPlayerShown(true);
      setPlayerOpen(true);
      setTheater(true);
      closePanelForTheater();
    });
  }

  useLayoutEffect(() => {
    if (!theater || !theaterLine) return undefined;
    const node = textRef.current;
    if (!node) return undefined;
    function fit() {
      const caption = node.querySelector(".theater-caption");
      const measure = node.querySelector(".theater-measure");
      const pieces = measure ? [...measure.querySelectorAll("[data-token-index]")] : [];
      const line = node.querySelector(".theater-line:not(.theater-measure)");
      const box = line ? getComputedStyle(line) : null;
      const padX = box ? (parseFloat(box.paddingLeft) || 0) + (parseFloat(box.paddingRight) || 0) : 0;
      const frame = node.closest(".page-column")?.querySelector(".lesson-video");
      if (caption && frame) {
        const frameBox = frame.getBoundingClientRect();
        const captionWidth = Math.max(160, Math.min(645, frameBox.width - 32));
        const nextWidth = `${Math.round(captionWidth)}px`;
        if (caption.style.width !== nextWidth) caption.style.width = nextWidth;
        const rowTop = Math.min(
          ...[...frame.querySelectorAll(".yt-tools, .yt-end")].map((el) => el.getBoundingClientRect().top),
        );
        const padBottom = parseFloat(getComputedStyle(node).paddingBottom) || 0;
        const lift = Number.isFinite(rowTop) ? frameBox.bottom - rowTop + 16 : 81;
        const nextMargin = `${Math.round(Math.max(0, lift - padBottom))}px`;
        if (caption.style.marginBottom !== nextMargin) caption.style.marginBottom = nextMargin;
      }
      const maxWidth = Math.max(0, (caption?.clientWidth || 0) - padX);
      if (!maxWidth || !pieces.length) return;
      const origin = pieces[0].getBoundingClientRect().left;
      let end = theaterLine.start;
      for (const el of pieces) {
        if (el.getBoundingClientRect().right - origin <= maxWidth + 0.5) end = Number(el.dataset.tokenIndex) + 1;
        else break;
      }
      const tokens = lesson[theaterLine.paragraphIndex] || [];
      while (end > theaterLine.start + 1 && tokens[end - 1]?.type === "text" && !/\S/.test(tokens[end - 1].value)) end -= 1;
      const next = { end, translation: theaterTranslation(theaterLine, end, maxWidth) };
      setTheaterView((current) => (
        current && current.end === next.end && current.translation === next.translation ? current : next
      ));
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    const frameEl = node.closest(".page-column")?.querySelector(".lesson-video");
    if (frameEl) observer.observe(frameEl);
    window.addEventListener("resize", fit);
    const image = frameEl?.querySelector("img");
    if (image && !image.complete) image.addEventListener("load", fit, { once: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
      image?.removeEventListener("load", fit);
    };
  }, [theater, theaterLine, lesson, textSize]);

  const passedTerms = useMemo(
    () => passedKeys.map((key) => locateTerm(lesson, key, meaningsFor)).filter(Boolean),
    [passedKeys, lesson],
  );
  useEffect(() => {
    const live = passedTerms.map((term) => term.key);
    if (live.length === passedKeys.length) return;
    passedRef.current = live;
    savePassed(live);
    setPassedKeys(live);
  }, [passedTerms, passedKeys]);

  function showExitHint() {
    setExitHint(true);
  }

  function rememberAccumulatorStatus(status) {
    if (!["Ignored", "New", "Recognized", "Familiar", "Learned", "Known"].includes(status)) return;
    setMoveChoice(status);
    setAccumulatorPrefs((current) => {
      const next = { ...current, splitDefault: status, moveTo: status };
      savePrefs(next);
      return next;
    });
  }

  function setAskOnExit(ask) {
    setAccumulatorPrefs((current) => {
      const next = { ...current, askOnExit: ask };
      savePrefs(next);
      return next;
    });
  }

  function releaseTerm(key) {
    setPassedKeys((current) => {
      if (!current.includes(key)) return current;
      const next = current.filter((item) => item !== key);
      passedRef.current = next;
      savePassed(next);
      return next;
    });
  }

  function applyPassed(keys, status) {
    const appearance = STATUS_APPEARANCE[status];
    if (!appearance || !keys?.length) return 0;
    const wanted = new Set(keys);
    const present = new Set();
    lessonRef.current.forEach((paragraph) => {
      paragraph.forEach((token) => {
        if (token.type !== "word" || token.kind !== "new") return;
        const key = token.value.toLowerCase();
        if (wanted.has(key)) present.add(key);
      });
    });
    if (!present.size) return 0;
    setLesson((current) => current.map((paragraph) => paragraph.map((token) => {
      if (token.type !== "word" || token.kind !== "new" || !present.has(token.value.toLowerCase())) return token;
      return { ...token, status, ...appearance };
    })));
    setPassedKeys((current) => {
      const next = current.filter((key) => !present.has(key));
      passedRef.current = next;
      savePassed(next);
      return next;
    });
    const gained = present.size * coinsForStatus(status);
    if (gained) {
      setLessonCoins((value) => value + gained);
      setBlueCoins((value) => value + gained);
      setBlueCoinTerms((value) => value + present.size);
    }
    if (progressPrompt === "finish") movedAtFinishRef.current = true;
    return present.size;
  }

  function clearBlueTickerTimers() {
    tickerTimersRef.current.forEach((id) => window.clearTimeout(id));
    tickerTimersRef.current = [];
  }

  function setBlueTicker(value) {
    const previous = tickerCountRef.current;
    tickerCountRef.current = value;
    if (value == null || previous == null || previous === value) setTickerLeaving(null);
    else setTickerLeaving(previous);
    setTickerCount(value);
  }

  function showBlueTicker(from, total) {
    clearBlueTickerTimers();
    tickerTargetRef.current = total;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = 1600;
    const step = 140;
    const first = reduced ? total : Math.min(from, total - 1) + 1;
    setBlueTicker(first);
    if (!reduced) {
      for (let next = first + 1; next <= total; next += 1) {
        const delay = (next - first) * step;
        tickerTimersRef.current.push(window.setTimeout(() => {
          if (tickerTargetRef.current !== total) return;
          setBlueTicker(next);
        }, delay));
      }
    }
    const steps = reduced ? 0 : total - first;
    tickerTimersRef.current.push(window.setTimeout(() => {
      if (tickerTargetRef.current !== total) return;
      setBlueTicker(null);
    }, steps * step + hold));
  }

  function passBlueKeys(keys) {
    const unique = [...new Set(keys)];
    if (!unique.length) return 0;
    const present = [];
    const seen = new Set();
    lessonRef.current.forEach((paragraph) => {
      paragraph.forEach((token) => {
        if (token.type !== "word" || token.kind !== "new") return;
        const key = token.value.toLowerCase();
        if (!unique.includes(key) || seen.has(key)) return;
        seen.add(key);
        present.push(key);
      });
    });
    if (!present.length) return 0;
    if (prefsRef.current.autoMove) {
      if (prefsRef.current.moveTo !== "Leave Blue") {
        const count = applyPassed(present, prefsRef.current.moveTo);
        return count * coinsForStatus(prefsRef.current.moveTo);
      }
      return 0;
    }
    const fresh = present.filter((key) => !passedRef.current.includes(key));
    if (!fresh.length) return 0;
    const previous = passedRef.current.length;
    const next = [...passedRef.current, ...fresh];
    passedRef.current = next;
    savePassed(next);
    setPassedKeys(next);
    const from = tickerCountRef.current == null ? previous : tickerCountRef.current;
    showBlueTicker(from, next.length);
    return 0;
  }

  passRef.current = passBlueKeys;

  useEffect(() => () => {
    clearBlueTickerTimers();
    window.clearTimeout(celebrationTimerRef.current);
  }, []);

  useEffect(() => {
    if (tickerCountRef.current == null) return;
    if (passedKeys.length >= tickerCountRef.current) return;
    clearBlueTickerTimers();
    tickerTargetRef.current = 0;
    setBlueTicker(null);
  }, [passedKeys.length]);

  function finishCoins(extraGained = 0) {
    const base = coinsAtFinishRef.current;
    const bonus = Math.max(0, lessonCoins + extraGained - base);
    return { base, bonus, terms: bonus };
  }

  function queueCelebration(snapshot, delay) {
    window.clearTimeout(celebrationTimerRef.current);
    celebrationTimerRef.current = window.setTimeout(() => setCelebration(snapshot), delay);
  }

  function continueProgress(prompt, extraGained = 0) {
    setProgressPrompt(null);
    setTermsList(null);
    if (prompt === "stats") return;
    if (prompt === "finish") {
      queueCelebration(finishCoins(extraGained), movedAtFinishRef.current ? 650 : 250);
      return;
    }
    window.setTimeout(() => showExitHint(), 500);
  }

  function blueKeysLeaving() {
    if (mode === "sentence") return sentenceBlueRef.current.get(sentenceIndex) || [];
    const root = textRef.current;
    if (mode === "page") {
      const cached = pageBlueRef.current.get(pageIndex);
      if (cached) return cached;
    }
    if (!root) return [];
    const bounds = (mode === "page" ? root.querySelector(".page-flow") : root)?.getBoundingClientRect();
    if (!bounds) return [];
    const keys = [];
    root.querySelectorAll("[data-word-id]").forEach((el) => {
      if (el.closest(".phrase-range")) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.bottom <= bounds.top + 1 || rect.top >= bounds.bottom - 1) return;
      const [paragraphIndex, tokenIndex] = el.dataset.wordId.split("-").map(Number);
      const token = lessonRef.current[paragraphIndex]?.[tokenIndex];
      if (token?.type === "word" && token.kind === "new") keys.push(token.value.toLowerCase());
    });
    return keys;
  }

  function requestExit() {
    setChromeMenu(null);
    passBlueKeys(blueKeysLeaving());
    if (!prefsRef.current.autoMove && prefsRef.current.askOnExit !== false && passedRef.current.length) {
      setListEdited(false);
      setMoveChoice(prefsRef.current.splitDefault);
      setProgressPrompt("exit");
      return;
    }
    showExitHint();
  }

  function requestFinish() {
    const gainedNow = passBlueKeys(blueKeysLeaving());
    const total = lessonCoins + gainedNow;
    if (!prefsRef.current.autoMove && passedRef.current.length) {
      coinsAtFinishRef.current = total;
      movedAtFinishRef.current = false;
      setListEdited(false);
      setMoveChoice(prefsRef.current.splitDefault);
      setProgressPrompt("finish");
      return;
    }
    queueCelebration({ base: total, bonus: 0, terms: 0 }, 250);
  }

  function applyFromPopover(status) {
    const prompt = progressPrompt;
    let extra = 0;
    if (status !== "Leave Blue") {
      const moved = applyPassed(passedTerms.map((term) => term.key), status);
      extra = moved * coinsForStatus(status);
      rememberAccumulatorStatus(status);
    }
    continueProgress(prompt, extra);
  }

  function finishListed(status) {
    const prompt = progressPrompt;
    const moved = status ? applyPassed(passedTerms.map((term) => term.key), status) : 0;
    if (status) rememberAccumulatorStatus(status);
    const extra = status ? moved * coinsForStatus(status) : 0;
    setTermsList(null);
    setActive(null);
    continueProgress(prompt, extra);
  }

  function openAccumulatorSettings() {
    setChromeMenu(null);
    setReaderSettings(true);
  }

  useEffect(() => {
    if (!termsList || passedTerms.length > 0 || listEnding.current) return;
    listEnding.current = true;
    const prompt = progressPrompt;
    const finishSnapshot = finishCoins();
    setTermsList(null);
    setActive(null);
    if (prompt === "stats") {
      listEnding.current = false;
      setProgressPrompt(null);
      return;
    }
    if (prompt === "finish") {
      setProgressPrompt(null);
      queueCelebration(finishSnapshot, movedAtFinishRef.current ? 650 : 250);
      return;
    }
    window.setTimeout(() => {
      listEnding.current = false;
      setExitHint(true);
      setProgressPrompt(null);
    }, 500);
  }, [termsList, passedTerms.length, progressPrompt, lessonCoins, blueCoins, blueCoinTerms]);

  useLayoutEffect(() => {
    if (theater || mode !== "page" || !textRef.current) return;
    const bounds = textRef.current.querySelector(".page-flow")?.getBoundingClientRect();
    if (!bounds) return;
    const keys = [];
    textRef.current.querySelectorAll("[data-word-id]").forEach((el) => {
      if (el.closest(".phrase-range")) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.bottom <= bounds.top + 1 || rect.top >= bounds.bottom - 1) return;
      const [paragraphIndex, tokenIndex] = el.dataset.wordId.split("-").map(Number);
      const token = lesson[paragraphIndex]?.[tokenIndex];
      if (token?.type === "word" && token.kind === "new") keys.push(token.value.toLowerCase());
    });
    pageBlueRef.current.set(pageIndex, keys);
  }, [theater, mode, pageIndex, lesson, pageStarts, textLayout, showTranslation, textSize]);

  useEffect(() => {
    if (mode !== "page") {
      prevPageRef.current = pageIndex;
      return;
    }
    const previous = prevPageRef.current;
    if (previous !== pageIndex) passRef.current(pageBlueRef.current.get(previous) || []);
    prevPageRef.current = pageIndex;
  }, [mode, pageIndex]);

  useLayoutEffect(() => {
    if (mode !== "sentence") return;
    const keys = [];
    (lesson[sentenceIndex] || []).forEach((token, tokenIndex) => {
      if (token.type !== "word" || token.kind !== "new") return;
      if (phrasesRef.current.some((phrase) => phraseCovers(phrase, sentenceIndex, tokenIndex))) return;
      keys.push(token.value.toLowerCase());
    });
    sentenceBlueRef.current.set(sentenceIndex, keys);
  }, [mode, sentenceIndex, lesson, savedPhrases]);

  useEffect(() => {
    if (mode !== "sentence") {
      prevSentenceRef.current = sentenceIndex;
      return;
    }
    const previous = prevSentenceRef.current;
    if (previous !== sentenceIndex) passRef.current(sentenceBlueRef.current.get(previous) || []);
    prevSentenceRef.current = sentenceIndex;
  }, [mode, sentenceIndex]);

  useEffect(() => {
    if (theater || mode !== "scroll" || !textRef.current) return undefined;
    const root = textRef.current;
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
      const passed = [];
      entries.forEach((entry) => {
        const id = entry.target.dataset.wordId;
        if (!id || entry.target.closest(".phrase-range")) return;
        if (entry.isIntersecting) {
          seen.add(id);
          return;
        }
        if (!seen.has(id) || !entry.rootBounds || entry.boundingClientRect.bottom > entry.rootBounds.top + 1) return;
        seen.delete(id);
        const [paragraphIndex, tokenIndex] = id.split("-").map(Number);
        const token = lessonRef.current[paragraphIndex]?.[tokenIndex];
        if (token?.type === "word" && token.kind === "new") passed.push(token.value.toLowerCase());
      });
      if (passed.length) passRef.current(passed);
    }, { root, threshold: [0, 0.01] });
    root.querySelectorAll("[data-word-id]").forEach((node) => {
      const [paragraphIndex, tokenIndex] = node.dataset.wordId.split("-").map(Number);
      const token = lesson[paragraphIndex]?.[tokenIndex];
      if (token?.kind === "new" && !node.closest(".phrase-range")) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [theater, mode, lesson, textLayout, showTranslation, textSize]);

  useLayoutEffect(() => {
    if (theater || (mode !== "scroll" && mode !== "page") || !textRef.current) {
      setPlayingOutOfView(false);
      return undefined;
    }
    const root = textRef.current;
    let showTimer = 0;
    function update() {
      const target = root.querySelector(".scroll-play-target.is-current");
      if (!target) {
        window.clearTimeout(showTimer);
        setPlayingOutOfView(false);
        return;
      }
      const rootBox = root.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      const center = (box.top + box.bottom) / 2;
      const rootCenter = (rootBox.top + rootBox.bottom) / 2;
      let out = false;
      if (mode === "page" && pageStarts) {
        const pageTop = pageStarts[pageIndex] ?? 0;
        const pageEnd = pageStarts[pageIndex + 1] ?? Number.POSITIVE_INFINITY;
        const contentTop = box.top - rootBox.top + pageTop;
        const mark = syncAnchor ?? contentTop;
        const startHere = mark >= pageTop - 0.5 && mark < pageEnd - 0.5;
        setSyncPointsUp(mark < pageTop);
        out = !startHere;
      } else {
        setSyncPointsUp(center < rootCenter);
        const visible = Math.min(box.bottom, rootBox.bottom) - Math.max(box.top, rootBox.top);
        const needed = Math.min(box.height, 48);
        out = visible < needed - 0.5;
      }
      window.clearTimeout(showTimer);
      if (!out) {
        setPlayingOutOfView(false);
        return;
      }
      if (mode === "page") {
        setPlayingOutOfView(true);
        return;
      }
      showTimer = window.setTimeout(() => setPlayingOutOfView(true), 120);
    }
    update();
    root.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(root);
    return () => {
      window.clearTimeout(showTimer);
      root.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [theater, mode, audioTime, textLayout, showTranslation, textSize, playerOpen, split, pageIndex, pageStarts, syncAnchor]);

  useEffect(() => {
    if (!reviewCardMenu) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".review-card-options")) return;
      setReviewCardMenu(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setReviewCardMenu(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [reviewCardMenu]);

  useEffect(() => {
    if (!reviewFilterOpen) setFilterSheetTall(false);
  }, [reviewFilterOpen]);

  useEffect(() => {
    if (!reviewFilterOpen) return undefined;
    function onPointerDown(event) {
      if (mobile) return;
      if (event.target.closest?.(".review-filter-popover, .review-scope-filter")) return;
      setReviewFilterOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setReviewFilterOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [reviewFilterOpen, mobile]);

  useEffect(() => {
    if (!modeMenu) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".mode-menu") || event.target.closest?.(".mode-selector") || event.target.closest?.(".audio-bar-mode")) return;
      setModeMenu(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setModeMenu(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modeMenu]);

  useEffect(() => {
    if (!demoSettings) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".demo-settings")) return;
      setDemoSettings(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setDemoSettings(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [demoSettings]);

  useEffect(() => {
    if (!chromeMenu) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".chrome-menu") || event.target.closest?.(".chrome-menu-anchor") || event.target.closest?.(".reader-menu") || event.target.closest?.(".theme-menu")) return;
      setChromeMenu(null);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setChromeMenu(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [chromeMenu]);

  useEffect(() => {
    if (!playerMenu) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".player-menu") || event.target.closest?.(".player-menu-anchor")) return;
      setPlayerMenu(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setPlayerMenu(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [playerMenu]);

  useEffect(() => {
    if (!playMenu) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".play-split")) return;
      setPlayMenu(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setPlayMenu(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [playMenu]);

  function runTheater(update) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scope = theaterScopeRef.current;
    if (reduced || !scope?.startViewTransition) {
      update();
      return;
    }
    theaterMotion.current += 1;
    document.documentElement.classList.add("theater-motion");
    const finish = () => {
      theaterMotion.current -= 1;
      if (theaterMotion.current <= 0) {
        theaterMotion.current = 0;
        document.documentElement.classList.remove("theater-motion");
      }
    };
    try {
      const vt = scope.startViewTransition(() => {
        flushSync(update);
      });
      vt.finished.then(finish, finish);
    } catch {
      finish();
      update();
    }
  }

  function transition(update) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduced) {
      try {
        document.startViewTransition(() => {
          flushSync(update);
        });
        return;
      } catch {
        update();
        return;
      }
    }
    update();
  }

  function setPlayback(next) {
    transition(() => setPlaying(next));
  }

  function onVideoPress() {
    if (playing) {
      setPlayback(false);
      return;
    }
    if (playerShown) {
      setPlayback(true);
      return;
    }
    startPlayback("video");
  }

  useEffect(() => {
    if (!playing || videoHovered) {
      setVideoChrome(true);
      return undefined;
    }
    const id = window.setTimeout(() => setVideoChrome(false), 3000);
    return () => window.clearTimeout(id);
  }, [playing, videoHovered]);

  function startPlayback(kind) {
    const asVideo = kind !== "audio" && lessonHasVideo;
    transition(() => {
      setPlayMenu(false);
      setMedia(asVideo ? "video" : "audio");
      if (asVideo) setVideoClosed(false);
      setPlayerShown(true);
      setPlayerOpen(!mobile);
      setPlaying(true);
    });
  }

  const mobileWidthRef = useRef(mobile);
  useEffect(() => {
    const enteredMobile = mobile && !mobileWidthRef.current;
    const leftMobile = !mobile && mobileWidthRef.current;
    mobileWidthRef.current = mobile;
    if (!playerShown) return;
    if (enteredMobile && !theater) setPlayerOpen(false);
    if (leftMobile) setPlayerOpen(true);
  }, [mobile, playerShown, theater]);

  function chooseLessonType(next) {
    if (next === lessonType) return;
    transition(() => {
      setLessonType(next);
      setPlayMenu(false);
      setPlayerMenu(false);
      setPlayerOpen(false);
      setPlayerShown(false);
      setPlaying(false);
      setTheater(false);
      setVideoClosed(false);
      setMedia(next === "audio" ? "audio" : "video");
    });
  }

  useEffect(() => {
    if (!playerShown) return undefined;
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      if (statsOpen || modeMenu || playerMenu || playMenu || chromeMenu || demoSettings || phrasePick || active || termMenu || reviewCard || lynxOpen || progressPrompt || termsList || readerSettings || celebration || exitHint) return;
      if (theater) {
        runTheater(() => setTheater(false));
        return;
      }
      dismissPlayer();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [playerShown, theater, statsOpen, modeMenu, playerMenu, playMenu, chromeMenu, demoSettings, phrasePick, active, termMenu, reviewCard, lynxOpen, progressPrompt, termsList, readerSettings, celebration, exitHint]);

  useEffect(() => {
    if (!statsOpen) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".stats-anchor, .stats-sheet, .stats-edit-popover, .stats-repair-layer, .stats-demo-menu, .accumulator-scrim")) return;
      setStatsOpen(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape" && !termsList && !progressPrompt) setStatsOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [statsOpen, termsList, progressPrompt]);

  function sidebarIsOpen() {
    if (theater || mobile) return false;
    if (panelTabs) return panelVisible;
    return reviewDocked || (lynxOpen && !lynxOverlay) || (sidePanel && !!active);
  }

  function wordTakesSidebar() {
    if (theater || mobile) return false;
    if (panelTabs) return panelVisible;
    if (lynxOpen && !lynxOverlay) return false;
    if (reviewDocked && !reviewListView) return false;
    return (reviewDocked && reviewListView) || sidePanel;
  }

  function wordDockedInSidebar() {
    if (panelTabs || theater || mobile) return false;
    return sidePanel && !!active && !reviewDocked && !(lynxOpen && !lynxOverlay);
  }

  function listIsSidebar() {
    if (cover) return false;
    return !panelTabs && !mobile && !theater && reviewDocked && reviewListView && !reviewOverlay;
  }

  function reviewActivityDocked() {
    return !mobile && !panelTabs && !theater && reviewDocked && !reviewOverlay && !reviewSuspended && !reviewListView;
  }

  function coverWordOverReview() {
    setShowMini(true);
    setSidePanel(true);
    if (wordOverReview) return;
    setWordOverReview(true);
    runCover("word", "in", () => {});
  }

  function lynxDockedInPanel() {
    return !mobile && !panelTabs && lynxOpen && !lynxOverlay;
  }

  function coverWordOverLynx() {
    setShowMini(true);
    if (wordOverLynx) return;
    setWordOverLynx(true);
    runCover("word", "in", () => {});
  }

  function settleWordInPanel() {
    if (wordTakesSidebar()) {
      givePanelToWord();
      setShowMini(true);
      return;
    }
    if (reviewActivityDocked()) {
      coverWordOverReview();
      return;
    }
    if (lynxDockedInPanel()) {
      coverWordOverLynx();
      return;
    }
    if (panelTabs || lynxOpen || reviewDocked) setShowMini(true);
  }

  function cancelCover() {
    coverGen.current += 1;
    if (coverTimer.current) {
      window.clearTimeout(coverTimer.current);
      coverTimer.current = null;
    }
    setCover(null);
  }

  function runCover(layer, phase, done) {
    const gen = coverGen.current + 1;
    coverGen.current = gen;
    if (coverTimer.current) window.clearTimeout(coverTimer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCover(null);
      done();
      return;
    }
    const finish = (ms) => {
      coverTimer.current = window.setTimeout(() => {
        coverTimer.current = null;
        if (coverGen.current !== gen) return;
        setCover(null);
        done();
      }, ms);
    };
    if (phase === "out") {
      setCover({ layer, phase: "hold" });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (coverGen.current !== gen) return;
          setCover({ layer, phase: "out" });
          finish(120);
        });
      });
      return;
    }
    setCover({ layer, phase });
    finish(200);
  }

  function showListUnderCover() {
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewListView(true);
    if (!reviewCard) setReviewCard(scopeForOpen());
    setReviewSuspended(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewDocked(true);
    setSidePanel(true);
  }

  function releaseSidebarForLynx() {
    if (listIsSidebar()) {
      setReviewCardMenu(false);
      setReviewFilterOpen(false);
      setReviewOverlay(false);
      setReviewReturns(false);
      setSidePanel(false);
      setShowMini(false);
      setActive(null);
      setLynxOverlay(false);
      setLynxReturns(false);
      setLynxOpen(true);
      runCover("lynx", "in", () => dismissDockedReview());
      return;
    }
    cancelCover();
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    if (reviewCard && (reviewDocked || reviewSuspended)) {
      setReviewDocked(false);
      setReviewSuspended(true);
    } else if (reviewCard) {
      closeReview();
    }
    setSidePanel(false);
    setShowMini(false);
    setActive(null);
    setLynxOverlay(false);
    setLynxReturns(false);
    setLynxOpen(true);
  }

  function floatLynx() {
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    if (reviewCard && !reviewDocked && !reviewSuspended) closeReview();
    setShowMini(false);
    setActive(null);
    setLynxOverlay(true);
    setLynxReturns(false);
    setLynxOpen(true);
  }

  function openLynx() {
    if (theater && !mobile) {
      transition(() => {
        setReviewCardMenu(false);
        setReviewFilterOpen(false);
        setReviewOverlay(false);
        setReviewReturns(false);
        setReviewCard(null);
        setReviewListView(false);
        setReviewDocked(false);
        setReviewSuspended(false);
        setSidePanel(false);
        setShowMini(false);
        setActive(null);
        setLynxOverlay(false);
        setLynxReturns(false);
        setLynxOpen(true);
      });
      return;
    }
    if (mobile) {
      transition(() => {
        if (reviewDocked || reviewListView) {
          setReviewCardMenu(false);
          setReviewFilterOpen(false);
          setReviewOverlay(false);
          setReviewReturns(false);
          setReviewCard(null);
          setReviewListView(false);
          setReviewDocked(false);
          setReviewSuspended(false);
          setSidePanel(false);
        }
        setLynxOverlay(false);
        setLynxReturns(false);
        setLynxOpen(true);
      });
      return;
    }
    if (panelTabs) {
      transition(() => selectPanelTab("lynx"));
      return;
    }
    if (sidebarIsOpen()) {
      if (listIsSidebar()) releaseSidebarForLynx();
      else transition(() => releaseSidebarForLynx());
    } else transition(() => floatLynx());
  }

  function closeLynx() {
    const returnToSidebar = !panelTabs && !mobile && !theater && lynxOpen && !lynxOverlay;
    if (returnToSidebar && !active) {
      showListUnderCover();
      runCover("lynx", "out", () => {
        setLynxOpen(false);
        setLynxOverlay(false);
        setLynxReturns(false);
      });
      return;
    }
    transition(() => {
      setLynxOpen(false);
      setLynxOverlay(false);
      setLynxReturns(false);
      if (returnToSidebar && active) dockSelectedWord();
    });
  }

  function closeLynxDialog() {
    if (lynxReturns && wide) {
      if (panelTabs) {
        setPanelTab("lynx");
        setPanelVisible(true);
        setSidePanel(true);
      }
      setLynxOverlay(false);
      setLynxReturns(false);
      setLynxOpen(true);
      return;
    }
    closeLynx();
  }

  function expandLynx() {
    setLynxReturns(true);
    setLynxOverlay(true);
  }

  function hideTabbedPanel() {
    releaseReviewHold();
    setPanelVisible(false);
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setShowMini(false);
    setSidePanel(false);
    setActive((current) => (current?.size === "large" ? { ...current, size: "small" } : current));
  }

  function closePanelForTheater() {
    setPanelVisible(false);
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewCard(null);
    setReviewListView(false);
    setReviewDocked(false);
    setReviewSuspended(false);
    setSidePanel(false);
    setShowMini(false);
    setWordOverReview(false);
    setWordOverLynx(false);
    setActive(null);
  }

  function toggleLynx() {
    if (panelTabs && !mobile && !theater) {
      if (panelVisible && panelTab === "lynx") {
        selectPanelTab(active ? "term" : "review");
        return;
      }
      selectPanelTab("lynx");
      return;
    }
    if (lynxOpen) closeLynx();
    else openLynx();
  }

  function showSnackbar() {
    // Status snackbar is off for now.
  }

  function undoSnackbar() {
    if (!snackbar?.undo) return;
    snackbar.undo();
    setSnackbar(null);
  }

  function restoreToken(paragraphIndex, tokenIndex, previous) {
    setLesson((current) => current.map((paragraph, pIndex) => {
      if (pIndex !== paragraphIndex) return paragraph;
      return paragraph.map((token, tIndex) => (
        tIndex === tokenIndex ? { ...token, ...previous } : token
      ));
    }));
  }

  useEffect(() => {
    if (!snackbar) return undefined;
    const id = snackbar.id;
    const fadeTimer = window.setTimeout(() => {
      setSnackbar((current) => (current?.id === id ? { ...current, leaving: true } : current));
    }, 2100);
    const hideTimer = window.setTimeout(() => {
      setSnackbar((current) => (current?.id === id ? null : current));
    }, 2500);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [snackbar?.id]);

  function savedAt(paragraphIndex, tokenIndex) {
    return savedPhrases.find((phrase) => phraseCovers(phrase, paragraphIndex, tokenIndex)) || null;
  }

  function openSaved(saved, paragraphIndex, tokenIndex, size) {
    setActive({
      paragraphIndex,
      tokenIndex,
      size,
      mode: "meaning",
      statusMenu: false,
      phrase: { ...saved, savedId: saved.id, invalid: false, suggestions: [] },
    });
  }

  function createLingQ(paragraphIndex, tokenIndex) {
    const token = lesson[paragraphIndex]?.[tokenIndex];
    if (!token || token.kind !== "new") return;
    const previous = {
      kind: token.kind,
      level: token.level ?? null,
      status: token.status,
      meaning: token.meaning,
    };
    setLesson((current) => current.map((paragraph, pIndex) => {
      if (pIndex !== paragraphIndex) return paragraph;
      return paragraph.map((item, tIndex) => {
        if (tIndex !== tokenIndex || item.kind !== "new") return item;
        return { ...item, kind: "lingq", level: 1, status: "New" };
      });
    }));
    releaseTerm(token.value.toLowerCase());
    showSnackbar("New", () => restoreToken(paragraphIndex, tokenIndex, previous));
  }

  function highlightSentenceTerm(paragraphIndex, tokenIndex) {
    if (mode !== "sentence" || paragraphIndex !== sentenceIndex) return;
    const pending = active?.phrase && !active.phrase.savedId && !active.phrase.invalid && phraseCovers(active.phrase, paragraphIndex, tokenIndex);
    if (pending) {
      setTermPulse({ key: "phrase-pending", id: Date.now() });
      return;
    }
    const phrase = savedPhrases.find((item) => phraseCovers(item, paragraphIndex, tokenIndex));
    if (phrase) {
      if (phrase.kind !== "lingq" || phrase.level < 1 || phrase.level > 3) return;
      setTermPulse({ key: `phrase-${phrase.id}`, id: Date.now() });
      return;
    }
    const token = lesson[paragraphIndex]?.[tokenIndex];
    if (!token || token.type !== "word") return;
    const inTicker = (token.kind === "lingq" && token.level >= 1 && token.level <= 3) || token.kind === "new";
    if (!inTicker) return;
    setTermPulse({ key: `word-${paragraphIndex}-${tokenIndex}`, id: Date.now() });
  }

  function panelIsOpen() {
    if (theater) return false;
    if (panelTabs && !mobile) return panelVisible;
    return !mobile && (reviewDocked || sidePanel);
  }

  function givePanelToWord() {
    if (theater) return;
    if (panelTabs && !mobile) {
      setReviewOverlay(false);
      setReviewReturns(false);
      setPanelTab("term");
      setPanelVisible(true);
      setSidePanel(true);
      setLynxOpen(false);
      setLynxOverlay(false);
      setLynxReturns(false);
      return;
    }
    if (listIsSidebar()) {
      setLynxOpen(false);
      setLynxOverlay(false);
      setLynxReturns(false);
      setSidePanel(true);
      runCover("word", "in", () => dismissDockedReview());
      return;
    }
    cancelCover();
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    dismissDockedReview();
    setSidePanel(true);
  }

  function handleWordClick(event, paragraphIndex, tokenIndex) {
    event.stopPropagation();
    if (pressRef.current.suppressClick) {
      pressRef.current.suppressClick = false;
      return;
    }
    if (reviewEdit) {
      cancelCover();
      setReviewEdit(false);
    }
    if (phrasePick) {
      if (phrasePick.paragraphIndex === paragraphIndex && phrasePick.tokenIndex === tokenIndex) return;
      const phrase = describePhrase(lesson, phrasePick, { paragraphIndex, tokenIndex });
      setPhrasePick(null);
      if (phrase.invalid) {
        setActive({
          paragraphIndex,
          tokenIndex,
          size: "medium",
          mode: "meaning",
          statusMenu: false,
          phrase: { ...phrase, savedId: null },
        });
        return;
      }
      if (autoLingq) {
        const saved = commitPhrase(phrase, "New");
        openSaved(saved, paragraphIndex, tokenIndex, "small");
      } else {
        setActive({
          paragraphIndex,
          tokenIndex,
          size: "small",
          mode: "meaning",
          statusMenu: false,
          phrase: { ...phrase, savedId: null },
        });
      }
      settleWordInPanel();
      return;
    }
    if (active?.phrase && !active.phrase.savedId && phraseCovers(active.phrase, paragraphIndex, tokenIndex)) {
      if (!showMini && active.size !== "large" && active.size !== "medium") setShowMini(true);
      return;
    }
    const saved = savedAt(paragraphIndex, tokenIndex);
    const panelOpenNow = wordTakesSidebar();
    const panelShowsWord = panelTabs
      ? panelVisible && panelTab === "term"
      : sidePanel && !lynxOpen && !reviewDocked;
    if (saved) {
      const sameWord = active?.phrase?.savedId === saved.id;
      if (sameWord && panelShowsWord) {
        if (!showMini && active?.size !== "large" && active?.size !== "medium") {
          setShowMini(true);
        }
        highlightSentenceTerm(paragraphIndex, tokenIndex);
        return;
      }
      if (sameWord && !panelOpenNow) {
        if (!showMini) setShowMini(true);
        if (reviewActivityDocked()) coverWordOverReview();
        if (lynxDockedInPanel()) coverWordOverLynx();
        return;
      }
      openSaved(saved, paragraphIndex, tokenIndex, "small");
      highlightSentenceTerm(paragraphIndex, tokenIndex);
      settleWordInPanel();
      return;
    }
    const sameWord = active
      && !active.phrase
      && active.paragraphIndex === paragraphIndex
      && active.tokenIndex === tokenIndex;
    if (sameWord && panelShowsWord) {
      if (!showMini && active?.size !== "large" && active?.size !== "medium") {
        setShowMini(true);
      }
      highlightSentenceTerm(paragraphIndex, tokenIndex);
      return;
    }
    if (sameWord && !panelOpenNow) {
      if (!showMini) setShowMini(true);
      if (reviewActivityDocked()) coverWordOverReview();
      if (lynxDockedInPanel()) coverWordOverLynx();
      return;
    }
    if (autoLingq) createLingQ(paragraphIndex, tokenIndex);
    setActive({ paragraphIndex, tokenIndex, size: "small", mode: "meaning", statusMenu: false });
    highlightSentenceTerm(paragraphIndex, tokenIndex);
    settleWordInPanel();
  }

  function handlePointerDown(event, paragraphIndex, tokenIndex) {
    if (phrasePick) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const startX = event.clientX;
    const startY = event.clientY;
    const saved = savedAt(paragraphIndex, tokenIndex);
    const timer = window.setTimeout(() => {
      pressRef.current.suppressClick = true;
      if (reviewEdit) {
        cancelCover();
        setReviewEdit(false);
      }
      const pending = active?.phrase && !active.phrase.savedId && phraseCovers(active.phrase, paragraphIndex, tokenIndex)
        ? active.phrase
        : null;
      if (pending) {
        if (!pending.invalid) {
          setActive({
            paragraphIndex,
            tokenIndex,
            size: "medium",
            mode: "meaning",
            statusMenu: false,
            phrase: pending,
          });
          highlightSentenceTerm(paragraphIndex, tokenIndex);
        }
        return;
      }
      if (saved) {
        openSaved(saved, paragraphIndex, tokenIndex, "medium");
        highlightSentenceTerm(paragraphIndex, tokenIndex);
        return;
      }
      if (autoLingq) createLingQ(paragraphIndex, tokenIndex);
      setActive({
        paragraphIndex,
        tokenIndex,
        size: "medium",
        mode: "meaning",
        statusMenu: false,
      });
      highlightSentenceTerm(paragraphIndex, tokenIndex);
    }, 480);

    function endPress(event) {
      if (event.type === "pointermove") {
        const moved = Math.hypot(event.clientX - startX, event.clientY - startY);
        if (moved <= 8) return;
      }
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", endPress);
      window.removeEventListener("pointerup", endPress);
      window.removeEventListener("pointercancel", endPress);
      if (event.type === "pointerup" && pressRef.current.suppressClick) {
        window.setTimeout(() => {
          pressRef.current.suppressClick = false;
        }, 0);
      }
    }

    window.addEventListener("pointermove", endPress);
    window.addEventListener("pointerup", endPress);
    window.addEventListener("pointercancel", endPress);
  }

  function commitPhrase(phrase, status, meaning) {
    if (!phrase || phrase.savedId || phrase.invalid) return null;
    const id = phraseIdRef.current;
    phraseIdRef.current += 1;
    const appearance = STATUS_APPEARANCE[status] || STATUS_APPEARANCE.New;
    const chosen = meaning || phrase.suggestions?.[0] || "";
    const saved = {
      id,
      start: phrase.start,
      end: phrase.end,
      text: phrase.text,
      meaning: chosen,
      meanings: chosen ? [chosen] : [],
      status: status === "New" ? "New" : status,
      ...appearance,
    };
    setSavedPhrases((current) => [...current, saved]);
    showSnackbar(status, () => {
      setSavedPhrases((current) => current.filter((item) => item.id !== id));
      setActive((current) => {
        if (current?.phrase?.savedId !== id) return current;
        return {
          ...current,
          phrase: {
            start: phrase.start,
            end: phrase.end,
            words: phrase.words,
            text: phrase.text,
            invalid: false,
            suggestions: phrase.suggestions || [],
            savedId: null,
          },
        };
      });
    });
    return saved;
  }

  function savePendingPhrase(status, meaning) {
    if (!active?.phrase || active.phrase.savedId || active.phrase.invalid) return;
    commitPhrase(active.phrase, status, meaning);
    setActive(null);
  }

  function chooseMeaning(meaning) {
    if (!active) return;
    const keepOpen = sidePanel || active.size === "large";
    if (active.phrase && !active.phrase.savedId && !active.phrase.invalid) {
      savePendingPhrase("New", meaning);
      return;
    }
    const token = lesson[active.paragraphIndex][active.tokenIndex];
    const previous = {
      kind: token.kind,
      level: token.level ?? null,
      status: token.status,
      meaning: token.meaning,
      meanings: token.meanings,
    };
    const { paragraphIndex, tokenIndex } = active;
    const creating = token.kind === "new";
    if (creating) releaseTerm(token.value.toLowerCase());
    setLesson((current) => current.map((paragraph, pIndex) => {
      if (pIndex !== paragraphIndex) return paragraph;
      return paragraph.map((item, tIndex) => {
        if (tIndex !== tokenIndex || item.type !== "word") return item;
        return { ...item, kind: "lingq", level: 1, status: "New", meaning, meanings: [meaning] };
      });
    }));
    showSnackbar("New", () => restoreToken(paragraphIndex, tokenIndex, previous));
    if (!keepOpen) setActive(null);
  }

  function updateMeanings(list) {
    if (!active) return;
    const meanings = list.map((item) => item.trim()).filter(Boolean);
    const meaning = meanings.join(" ; ");
    if (active.phrase?.savedId) {
      const phraseId = active.phrase.savedId;
      setSavedPhrases((current) => current.map((item) => (
        item.id === phraseId ? { ...item, meaning, meanings } : item
      )));
      setActive((current) => (
        current?.phrase?.savedId === phraseId
          ? { ...current, phrase: { ...current.phrase, meaning, meanings } }
          : current
      ));
      return;
    }
    if (active.phrase && !active.phrase.savedId) {
      if (meanings.length) chooseMeaning(meanings[0]);
      return;
    }
    const { paragraphIndex, tokenIndex } = active;
    const token = lesson[paragraphIndex]?.[tokenIndex];
    if (!token || token.type !== "word") return;
    const creating = token.kind === "new" && meanings.length > 0;
    setLesson((current) => current.map((paragraph, pIndex) => {
      if (pIndex !== paragraphIndex) return paragraph;
      return paragraph.map((item, tIndex) => {
        if (tIndex !== tokenIndex || item.type !== "word") return item;
        return creating
          ? { ...item, kind: "lingq", level: 1, status: "New", meaning, meanings }
          : { ...item, meaning, meanings };
      });
    }));
  }

  function handleStatusChange(status) {
    if (!active) return;
    if (active.phrase && !active.phrase.savedId) {
      if (!active.phrase.invalid) savePendingPhrase(status);
      else setActive(null);
      return;
    }
    const appearance = STATUS_APPEARANCE[status];
    if (active.phrase?.savedId) {
      const phraseId = active.phrase.savedId;
      const phrase = savedPhrases.find((item) => item.id === phraseId);
      if (!phrase) return;
      if (phrase.status === status && phrase.kind === appearance.kind && (phrase.level ?? null) === (appearance.level ?? null)) {
        return;
      }
      const previous = { status: phrase.status, kind: phrase.kind, level: phrase.level ?? null };
      setSavedPhrases((current) => current.map((item) => (
        item.id === phraseId ? { ...item, status, ...appearance } : item
      )));
      setActive((current) => (current ? {
        ...current,
        phrase: { ...current.phrase, status, ...appearance },
      } : current));
      showSnackbar(status, () => {
        setSavedPhrases((current) => current.map((item) => (
          item.id === phraseId ? { ...item, ...previous } : item
        )));
        setActive((current) => (
          current?.phrase?.savedId === phraseId
            ? { ...current, phrase: { ...current.phrase, ...previous } }
            : current
        ));
      });
      return;
    }
    const token = lesson[active.paragraphIndex][active.tokenIndex];
    if (
      token.status === status
      && token.kind === appearance.kind
      && (token.level ?? null) === (appearance.level ?? null)
    ) {
      return;
    }
    const previous = {
      status: token.status,
      kind: token.kind,
      level: token.level ?? null,
      meaning: token.meaning,
      meanings: token.meanings,
    };
    const { paragraphIndex, tokenIndex } = active;
    const promoting = token.kind === "new";
    if (termsList) setListEdited(true);
    releaseTerm(token.value.toLowerCase());
    setLesson((current) => current.map((paragraph, pIndex) => {
      if (pIndex !== paragraphIndex) return paragraph;
      return paragraph.map((item, tIndex) => {
        if (tIndex !== tokenIndex || item.type !== "word") return item;
        if (!promoting) return { ...item, status, ...appearance };
        const top = meaningsFor(item.value)[0] || "";
        const meaning = item.meaning || top;
        return {
          ...item,
          status,
          ...appearance,
          meaning,
          meanings: item.meanings?.length ? item.meanings : (meaning ? [meaning] : []),
        };
      });
    }));
    showSnackbar(status, () => restoreToken(paragraphIndex, tokenIndex, previous));
  }

  function changeTermStatus(paragraphIndex, tokenIndex, status, phraseId) {
    const appearance = STATUS_APPEARANCE[status];
    if (phraseId === "pending") {
      const phrase = active?.phrase;
      if (!phrase || phrase.savedId || phrase.invalid) {
        setTermMenu(null);
        return;
      }
      const saved = commitPhrase(phrase, status);
      if (saved) {
        setActive((current) => (
          current?.phrase && !current.phrase.savedId
            ? { ...current, phrase: { ...saved, savedId: saved.id, invalid: false, suggestions: phrase.suggestions || [] } }
            : current
        ));
      }
      setTermMenu(null);
      return;
    }
    if (phraseId) {
      const phrase = savedPhrases.find((item) => item.id === phraseId);
      if (!phrase) return;
      if (phrase.status === status && phrase.kind === appearance.kind && (phrase.level ?? null) === (appearance.level ?? null)) {
        setTermMenu(null);
        return;
      }
      const previous = { status: phrase.status, kind: phrase.kind, level: phrase.level ?? null };
      setSavedPhrases((current) => current.map((item) => (
        item.id === phraseId ? { ...item, status, ...appearance } : item
      )));
      setActive((current) => (
        current?.phrase?.savedId === phraseId
          ? { ...current, phrase: { ...current.phrase, status, ...appearance } }
          : current
      ));
      showSnackbar(status, () => {
        setSavedPhrases((current) => current.map((item) => (
          item.id === phraseId ? { ...item, ...previous } : item
        )));
        setActive((current) => (
          current?.phrase?.savedId === phraseId
            ? { ...current, phrase: { ...current.phrase, ...previous } }
            : current
        ));
      });
    } else {
      const token = lesson[paragraphIndex][tokenIndex];
      if (
        token.status === status
        && token.kind === appearance.kind
        && (token.level ?? null) === (appearance.level ?? null)
      ) {
        setTermMenu(null);
        return;
      }
      const promoting = token.kind === "new";
      const previous = {
        status: token.status,
        kind: token.kind,
        level: token.level ?? null,
        meaning: token.meaning,
        meanings: token.meanings,
      };
      releaseTerm(token.value.toLowerCase());
      setLesson((current) => current.map((paragraph, pIndex) => {
        if (pIndex !== paragraphIndex) return paragraph;
        return paragraph.map((item, tIndex) => {
          if (tIndex !== tokenIndex || item.type !== "word") return item;
          if (!promoting) return { ...item, status, ...appearance };
          const top = meaningsFor(item.value)[0] || "";
          const meaning = item.meaning || top;
          return {
            ...item,
            status,
            ...appearance,
            meaning,
            meanings: item.meanings?.length ? item.meanings : (meaning ? [meaning] : []),
          };
        });
      }));
      showSnackbar(status, () => restoreToken(paragraphIndex, tokenIndex, previous));
    }
    setTermMenu(null);
  }

  function changeReviewStatus(item, status) {
    if (item.phraseId) {
      const phrase = savedPhrases.find((entry) => entry.id === item.phraseId);
      changeTermStatus(phrase?.start?.paragraphIndex ?? 0, phrase?.start?.tokenIndex ?? 0, status, item.phraseId);
      return;
    }
    const appearance = STATUS_APPEARANCE[status];
    const key = item.term.toLowerCase();
    const previous = [];
    lesson.forEach((paragraph, paragraphIndex) => {
      paragraph.forEach((token, tokenIndex) => {
        if (token.type !== "word" || token.value.toLowerCase() !== key) return;
        previous.push({
          paragraphIndex,
          tokenIndex,
          status: token.status,
          kind: token.kind,
          level: token.level ?? null,
          meaning: token.meaning,
        });
      });
    });
    if (!previous.length) return;
    const unchanged = previous.every((token) => (
      token.status === status
      && token.kind === appearance.kind
      && (token.level ?? null) === (appearance.level ?? null)
    ));
    if (unchanged) return;
    setLesson((current) => current.map((paragraph) => paragraph.map((token) => {
      if (token.type !== "word" || token.value.toLowerCase() !== key) return token;
      return { ...token, status, ...appearance };
    })));
    showSnackbar(status, () => {
      setLesson((current) => current.map((paragraph, paragraphIndex) => paragraph.map((token, tokenIndex) => {
        const match = previous.find((entry) => entry.paragraphIndex === paragraphIndex && entry.tokenIndex === tokenIndex);
        return match
          ? { ...token, status: match.status, kind: match.kind, level: match.level, meaning: match.meaning }
          : token;
      })));
    });
  }

  function openTerm(paragraphIndex, tokenIndex, phrase) {
    setTermMenu(null);
    if (phrase?.id) openSaved(phrase, paragraphIndex, tokenIndex, "large");
    else if (phrase) {
      setActive({ paragraphIndex, tokenIndex, size: "large", mode: "meaning", statusMenu: false, phrase });
    } else setActive({ paragraphIndex, tokenIndex, size: "large", mode: "meaning", statusMenu: false });
    if (wordTakesSidebar()) {
      givePanelToWord();
      setShowMini(false);
    }
  }

  function editReviewedTerm(item) {
    if (item?.paragraphIndex == null || item.tokenIndex == null) return;
    const phrase = item.phraseId != null ? savedPhrases.find((entry) => entry.id === item.phraseId) : null;
    const dockedActivity = !mobile && !panelTabs && !theater && reviewDocked && !reviewOverlay && !reviewSuspended && !reviewListView;
    const open = (size) => {
      if (phrase) openSaved(phrase, item.paragraphIndex, item.tokenIndex, size);
      else setActive({ paragraphIndex: item.paragraphIndex, tokenIndex: item.tokenIndex, size, mode: "meaning", statusMenu: false });
    };
    if (dockedActivity) {
      cancelCover();
      open("large");
      setShowMini(false);
      setSidePanel(true);
      setReviewEdit(true);
      runCover("word", "in", () => {});
      return;
    }
    setReviewEdit(false);
    open("large");
    setShowMini(false);
  }

  function openListedTerm(item) {
    if (item?.paragraphIndex == null || item.tokenIndex == null) return;
    if (reviewEdit) {
      cancelCover();
      setReviewEdit(false);
    }
    const phrase = item.phraseId != null ? savedPhrases.find((entry) => entry.id === item.phraseId) : null;
    const overReviewDialog = Boolean(reviewCard) && !reviewSuspended && !(reviewDocked && !reviewOverlay);
    if (phrase) openSaved(phrase, item.paragraphIndex, item.tokenIndex, overReviewDialog ? "large" : "small");
    else {
      if (item.status === "Blue" && autoLingq) createLingQ(item.paragraphIndex, item.tokenIndex);
      setActive({
        paragraphIndex: item.paragraphIndex,
        tokenIndex: item.tokenIndex,
        size: overReviewDialog ? "large" : "small",
        mode: "meaning",
        statusMenu: false,
      });
    }
    highlightSentenceTerm(item.paragraphIndex, item.tokenIndex);
    if (overReviewDialog) {
      setShowMini(false);
      return;
    }
    if (!reviewDocked) closeReview();
    givePanelToWord();
    setShowMini(true);
  }

  function onLessonPointerDown(event) {
    if (!mobile || theater || (mode !== "page" && mode !== "sentence")) return;
    if (event.button !== 0) return;
    if (event.target.closest?.("button, a, input, textarea, .sentence-terms, .widget-small, .widget-medium, .widget-large, .status-snackbar, .review-card, .phrase-error")) return;

    const startX = event.clientX;
    const startY = event.clientY;
    let axis = null;
    let swiped = false;

    function cleanup() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    }

    function onMove(moveEvent) {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (!axis) {
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          cleanup();
          return;
        }
        axis = "x";
      }
      if (Math.abs(dx) >= 48) swiped = true;
    }

    function onUp(upEvent) {
      cleanup();
      if (!swiped) return;
      pressRef.current.suppressClick = true;
      const dx = upEvent.clientX - startX;
      if (dx <= -48) {
        if (mode === "sentence") setSentenceIndex((index) => Math.min(lesson.length - 1, index + 1));
        if (mode === "page") setPageIndex((index) => Math.min((pageStarts?.length ?? 1) - 1, index + 1));
      } else if (dx >= 48) {
        if (mode === "sentence") setSentenceIndex((index) => Math.max(0, index - 1));
        if (mode === "page") setPageIndex((index) => Math.max(0, index - 1));
      }
      window.setTimeout(() => {
        pressRef.current.suppressClick = false;
      }, 0);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  function openLarge() {
    if (reviewActivityDocked()) {
      setActive((current) => (current ? { ...current, size: "small", statusMenu: false } : current));
      coverWordOverReview();
      return;
    }
    if (lynxDockedInPanel()) {
      setActive((current) => (current ? { ...current, size: "small", statusMenu: false } : current));
      coverWordOverLynx();
      return;
    }
    setActive((current) => (current ? { ...current, size: "large", statusMenu: false } : current));
  }

  function closeReview() {
    releaseReviewHold();
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewCard(null);
    setReviewListView(false);
    setReviewDocked(false);
    setReviewSuspended(false);
    setReviewEdit(false);
    setWordOverReview(false);
    setWordOverLynx(false);
    setSidePanel(false);
  }

  function closeReviewDialog() {
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    if (reviewReturns && wide && !theater) {
      if (panelTabs) {
        setShowMini(false);
        setPanelTab("review");
        setPanelVisible(true);
        setLynxOpen(false);
        setLynxOverlay(false);
        setLynxReturns(false);
      }
      setReviewDocked(true);
      setReviewSuspended(false);
      setSidePanel(true);
      setReviewOverlay(false);
      setReviewReturns(false);
      return;
    }
    closeReview();
  }

  function floatReview() {
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewDocked(false);
    setReviewSuspended(false);
    setReviewOverlay(true);
    setReviewReturns(false);
    if (lynxOverlay && !lynxReturns) {
      setLynxOpen(false);
      setLynxOverlay(false);
      setLynxReturns(false);
    }
    setShowMini(false);
    setActive(null);
    setSidePanel(false);
  }

  function dismissDockedReview() {
    if (!reviewDocked && !reviewSuspended) return;
    frozenScope.current = false;
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewCard(null);
    setReviewListView(false);
    setReviewDocked(false);
    setReviewSuspended(false);
    setReviewEdit(false);
    setWordOverReview(false);
    setWordOverLynx(false);
  }

  useLayoutEffect(() => {
    if (!reviewCard || reviewSuspended) {
      reviewPortalNode.remove();
      return undefined;
    }
    if (reviewDocked && !reviewOverlay) {
      if (!reviewDockHost) {
        reviewPortalNode.remove();
        return undefined;
      }
      if (reviewPortalNode.parentElement !== reviewDockHost) reviewDockHost.appendChild(reviewPortalNode);
      return undefined;
    }
    if (reviewPortalNode.parentElement !== document.body) document.body.appendChild(reviewPortalNode);
    return undefined;
  }, [reviewCard, reviewDocked, reviewDockHost, reviewOverlay, reviewSuspended, reviewPortalNode]);

  useLayoutEffect(() => {
    const keep = !mobile && (lynxOpen || (panelTabs && panelVisible));
    if (!keep) {
      lynxPortalNode.remove();
      return undefined;
    }
    if (!lynxOverlay && lynxDockHost) {
      if (lynxPortalNode.parentElement !== lynxDockHost) lynxDockHost.appendChild(lynxPortalNode);
      return undefined;
    }
    if (lynxOpen) {
      if (lynxPortalNode.parentElement !== document.body) document.body.appendChild(lynxPortalNode);
      return undefined;
    }
    lynxPortalNode.remove();
    return undefined;
  }, [mobile, lynxOpen, lynxOverlay, lynxDockHost, lynxPortalNode, panelTabs, panelVisible]);

  useEffect(() => {
    const dialogOpen = reviewCard && !reviewSuspended && !(reviewDocked && !reviewOverlay);
    if (!dialogOpen) return undefined;
    function onKeyDown(event) {
      if (event.key !== "Escape" || reviewCardMenu || reviewFilterOpen) return;
      if (active?.size === "large") return;
      closeReviewDialog();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [reviewCard, reviewSuspended, reviewDocked, reviewOverlay, reviewReturns, reviewCardMenu, reviewFilterOpen, wide, theater, panelTabs, active]);

  function dockReview() {
    if (theater && !mobile) return;
    setReviewCardMenu(false);
    if (panelTabs && !mobile) {
      setShowMini(false);
      setReviewOverlay(false);
      setReviewReturns(false);
      setPanelTab("review");
      setPanelVisible(true);
      setReviewDocked(true);
      setReviewSuspended(false);
      setSidePanel(true);
      setLynxOpen(false);
      setLynxOverlay(false);
      setLynxReturns(false);
      return;
    }
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setShowMini(false);
    setActive(null);
    setReviewDocked(true);
    setReviewSuspended(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setSidePanel(true);
  }

  function expandReview() {
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewReturns(true);
    setReviewOverlay(true);
  }

  function chooseReviewAction(action) {
    if (theater && !mobile) return;
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    if (action === "list") {
      if (reviewCard) {
        setReviewListView(true);
        if (reviewSuspended) dockReview();
        return;
      }
      openSideVocabulary();
      return;
    }
    if (REVIEW_CARDS[action]) {
      setReviewListView(false);
      setReviewCard(action);
      if (!wide || mobile) return;
      if (sidebarIsOpen()) dockReview();
      else floatReview();
    }
  }

  useLayoutEffect(() => {
    function keysForParagraph(index) {
      return (lesson[index] || []).flatMap((token, tokenIndex) => (
        token.type === "word" ? [`${index}-${tokenIndex}`] : []
      )).join(",");
    }

    function visibleWordKeys() {
      const root = textRef.current;
      if (!root) return "";
      const frame = root.querySelector(".page-flow") || root;
      const box = frame.getBoundingClientRect();
      const view = root.getBoundingClientRect();
      const top = Math.max(box.top, view.top);
      const bottom = Math.min(box.bottom, view.bottom);
      const keys = [];
      frame.querySelectorAll("[data-word-id]").forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        if (rect.bottom > top + 1 && rect.top < bottom - 1) keys.push(node.dataset.wordId);
      });
      return keys.join(",");
    }

    function apply() {
      let next = null;
      if (reviewCard === "sentence") {
        const visible = mode === "page" || mode === "scroll" ? visibleWordKeys() : "";
        const paragraph = Number(visible.split(",").find(Boolean)?.split("-")[0]);
        const index = mode === "sentence" ? sentenceIndex : Number.isNaN(paragraph) ? sentenceIndex : paragraph;
        next = keysForParagraph(index);
      } else if (reviewCard === "page") {
        next = mode === "sentence" ? keysForParagraph(sentenceIndex) : visibleWordKeys();
      }
      setReviewScopeKey((current) => (current === next ? current : next));
    }

    if (frozenScope.current) return undefined;
    apply();
    if (!reviewCard || reviewCard === "lesson" || mode !== "scroll") return undefined;
    const node = textRef.current;
    if (!node) return undefined;
    node.addEventListener("scroll", apply, { passive: true });
    return () => node.removeEventListener("scroll", apply);
  }, [reviewCard, mode, sentenceIndex, pageIndex, pageStarts, lesson, textLayout, showTranslation, textSize, scopeEpoch]);

  function startDefaultReview() {
    if (theater && !mobile) return;
    const activitiesOpen = Boolean(reviewCard) && !reviewSuspended && !reviewListView;
    if (panelTabs && !mobile) {
      if (!panelVisible) {
        if (reviewOverlay && reviewCard && !reviewSuspended) {
          closeReview();
          return;
        }
        setReviewListView(false);
        takeReviewScope();
        floatReview();
        return;
      }
      if (panelTab === "review" && activitiesOpen) return;
      setReviewListView(false);
      takeReviewScope();
      selectPanelTab("review");
      return;
    }
    const columnOpen = wide && sidebarIsOpen() && !reviewOverlay && !lynxOverlay;
    if (columnOpen) {
      if (reviewDocked && activitiesOpen) return;
      setReviewListView(false);
      takeReviewScope();
      dockReview();
      return;
    }
    if (reviewCard && !reviewSuspended) {
      closeReview();
      return;
    }
    reviewScopeStale.current = false;
    chooseReviewAction(scopeForOpen());
  }

  function openSideVocabulary({ dock = false } = {}) {
    if (theater && !mobile) return;
    setReviewCardMenu(false);
    setReviewListView(true);
    takeReviewScope();
    setReviewSuspended(false);
    if (!wide || mobile) {
      setLynxOpen(false);
      setLynxOverlay(false);
      setLynxReturns(false);
      setReviewDocked(false);
      setReviewOverlay(false);
      setReviewReturns(false);
      setShowMini(false);
      return;
    }
    if (dock || sidebarIsOpen()) {
      dockReview();
      return;
    }
    floatReview();
  }

  function selectPanelTab(tab) {
    if (theater) return;
    setPanelTab(tab);
    setPanelVisible(true);
    setSidePanel(true);
    setLynxOverlay(false);
    setLynxReturns(false);
    setLynxOpen(tab === "lynx");
    if (tab !== "term") setShowMini(false);
    if (tab !== "review") {
      setReviewOverlay(false);
      setReviewReturns(false);
    }
    if (tab !== "review") return;
    setReviewDocked(true);
    setReviewSuspended(false);
    takeReviewScope();
    if (reviewCard) return;
    setReviewListView(true);
  }

  function choosePanelTabs(next) {
    if (next) {
      const open = !mobile && ((lynxOpen && (!lynxOverlay || lynxReturns)) || reviewDocked || (sidePanel && !!active));
      setPanelVisible(open);
      setPanelTab(lynxOpen ? "lynx" : reviewDocked || !active ? "review" : "term");
      if (open) setSidePanel(true);
      setPanelTabs(true);
      return;
    }
    setPanelTabs(false);
    setPanelVisible(false);
    if (panelTab === "lynx") {
      setReviewOverlay(false);
      setReviewReturns(false);
      setLynxOverlay(false);
      setLynxReturns(false);
      setReviewDocked(false);
      setReviewCard(null);
      setReviewListView(false);
      setReviewSuspended(false);
      setSidePanel(false);
      setShowMini(false);
      setActive(null);
      setLynxOpen(true);
      return;
    }
    if (panelTab === "review" && reviewDocked) {
      setLynxOpen(false);
      setShowMini(false);
      setActive(null);
      setSidePanel(true);
      return;
    }
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewDocked(false);
    setSidePanel(Boolean(active));
  }

  useEffect(() => {
    if (mobile || theater || !panelTabs || !panelVisible) return;
    let next = null;
    if (panelTab === "lynx") next = "lynx";
    else if (panelTab === "term" && active) next = "term";
    else if (panelTab === "review" && reviewCard) next = reviewListView ? "list" : "review";
    if (!next) return;
    if (next === "term") panelWordKey.current = wordKey(active);
    setPanelMemory(next);
  }, [mobile, theater, panelTabs, panelVisible, panelTab, active, reviewCard, reviewListView]);

  function hideDefaultPanel() {
    releaseReviewHold();
    cancelCover();
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewCard(null);
    setReviewListView(false);
    setReviewDocked(false);
    setReviewSuspended(false);
    setReviewEdit(false);
    setWordOverReview(false);
    setWordOverLynx(false);
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setSidePanel(false);
    setActive((current) => (current ? { ...current, size: "small" } : current));
    setShowMini(Boolean(active));
  }

  function closeDockedWord() {
    if (wordOverLynx) {
      setShowMini(false);
      runCover("word", "out", () => {
        setWordOverLynx(false);
        setActive(null);
        setShowMini(false);
      });
      return;
    }
    if (wordOverReview) {
      setShowMini(false);
      runCover("word", "out", () => {
        setWordOverReview(false);
        setWordOverLynx(false);
        setActive(null);
        setShowMini(false);
      });
      return;
    }
    if (reviewEdit) {
      setShowMini(false);
      runCover("word", "out", () => {
        setReviewEdit(false);
        setActive(null);
        setShowMini(false);
      });
      return;
    }
    if (panelTabs || mobile || theater) {
      setActive(null);
      setShowMini(false);
      openSideVocabulary({ dock: true });
      return;
    }
    showListUnderCover();
    setShowMini(false);
    runCover("word", "out", () => {
      setActive(null);
      setShowMini(false);
    });
  }

  function dockSelectedWord() {
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setReviewOverlay(false);
    setReviewReturns(false);
    setReviewCard(null);
    setReviewListView(false);
    setReviewDocked(false);
    setReviewSuspended(false);
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setWordOverReview(false);
    setWordOverLynx(false);
    setActive((current) => (current ? { ...current, size: "small", statusMenu: false } : current));
    setShowMini(true);
    setSidePanel(true);
  }

  function openPanelToWord() {
    setReviewOverlay(false);
    setReviewCardMenu(false);
    setReviewFilterOpen(false);
    setShowMini(false);
    if (panelTabs && !mobile) {
      selectPanelTab("term");
      return;
    }
    dismissDockedReview();
    setLynxOpen(false);
    setLynxOverlay(false);
    setLynxReturns(false);
    setSidePanel(true);
  }

  function openRememberedPanel() {
    const rememberedWord = panelMemory === "term" && active && wordKey(active) === panelWordKey.current;
    if (panelTabs && !mobile) {
      if (panelMemory === "lynx") {
        selectPanelTab("lynx");
        return;
      }
      if (rememberedWord) {
        selectPanelTab("term");
        return;
      }
      if ((panelMemory === "review" || panelMemory === "list") && reviewCard) {
        selectPanelTab("review");
        setReviewListView(panelMemory === "list");
        return;
      }
      selectPanelTab("review");
      setReviewListView(true);
      return;
    }
    if (panelMemory === "lynx") {
      openSideVocabulary({ dock: true });
      return;
    }
    if (rememberedWord) {
      dismissDockedReview();
      setLynxOpen(false);
      setSidePanel(true);
      return;
    }
    if ((panelMemory === "review" || panelMemory === "list") && reviewCard) {
      setReviewListView(panelMemory === "list");
      dockReview();
      return;
    }
    openSideVocabulary({ dock: true });
  }

  function toggleSidePanel() {
    if (theater) return;
    const panelShowing = panelTabs ? panelVisible : sidebarIsOpen();
    if (panelShowing) {
      if (panelTabs && !mobile) hideTabbedPanel();
      else hideDefaultPanel();
      return;
    }
    if (panelTabs && !mobile) {
      openRememberedPanel();
      return;
    }
    if (active) {
      dockSelectedWord();
      return;
    }
    openSideVocabulary({ dock: true });
  }

  function collapseSidePanel() {
    setPanelVisible(false);
    setReviewOverlay(false);
    setReviewDocked(false);
    if (lynxOverlay && !lynxReturns) {
      setLynxOpen(false);
      setLynxOverlay(false);
    } else {
      setLynxOverlay(false);
      setLynxReturns(false);
    }
    if (!sidePanel) return;
    setSidePanel(false);
    setShowMini(false);
    setWordOverReview(false);
    setWordOverLynx(false);
    setActive(null);
  }

  useEffect(() => () => {
    if (coverTimer.current) window.clearTimeout(coverTimer.current);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1024px)");
    function closeIfNarrow() {
      if (query.matches) collapseSidePanel();
    }
    query.addEventListener("change", closeIfNarrow);
    return () => query.removeEventListener("change", closeIfNarrow);
  }, [sidePanel, reviewDocked]);

  function startPhraseSelect() {
    if (!active) return;
    setPhrasePick({ paragraphIndex: active.paragraphIndex, tokenIndex: active.tokenIndex });
    setActive(null);
  }

  useEffect(() => {
    function onPointerDown(event) {
      const popup = wordPopupOpenRef.current;
      const insidePopup = event.target.closest?.(".widget-small, .widget-medium, .widget-large, .phrase-error, .word");
      scrollSeekLock.current = Boolean(popup && !insidePopup);
    }
    function onClick() {
      scrollSeekLock.current = false;
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  function syncPlayingText() {
    if (mode === "sentence") {
      setSentenceIndex(scrollUnitForTime("sentences", audioTime));
      return;
    }
    const root = textRef.current;
    const target = root?.querySelector(".scroll-play-target.is-current");
    if (!root || !target) return;
    const rootBox = root.getBoundingClientRect();
    const targetBox = target.getBoundingClientRect();
    if (mode === "page" && pageStarts) {
      const offset = pageStarts[pageIndex] ?? 0;
      const start = targetBox.top - rootBox.top + offset;
      const mark = syncAnchor ?? start;
      let next = 0;
      pageStarts.forEach((startAt, index) => {
        if (startAt <= mark + 0.5) next = index;
      });
      setPageIndex(next);
      return;
    }
    const top = root.scrollTop + (targetBox.top - rootBox.top) - (root.clientHeight - targetBox.height) / 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
  }

  function playFromScrollUnit(startIndex) {
    if (!playerShown) return;
    if (mode === "page" && pageStarts && textRef.current) {
      const node = textRef.current.querySelector(`[data-page-paragraph="${startIndex}"]`);
      const pageTop = pageStarts[pageIndex] ?? 0;
      const blockStart = node ? contentTopWithin(node, textRef.current) : pageTop;
      syncAnchorLock.current = true;
      setSyncAnchor(blockStart < pageTop - 0.5 ? pageTop : null);
    } else {
      syncAnchorLock.current = true;
      setSyncAnchor(null);
    }
    const nextTime = scrollUnitTime(startIndex);
    syncAnchorLock.current = nextTime !== audioTime;
    setAudioTime(nextTime);
  }

  useEffect(() => {
    if (syncAnchorLock.current) {
      syncAnchorLock.current = false;
      return;
    }
    setSyncAnchor(null);
  }, [audioTime, mode]);

  function startFromHere() {
    if (!active) return;
    const paragraphIndex = active.paragraphIndex;
    const tokenIndex = active.tokenIndex;
    revealTermRef.current = { paragraphIndex, tokenIndex };
    setActive(null);
    setRevealPlaying((count) => count + 1);
    const asVideo = lessonHasVideo;
    transition(() => {
      setAudioTime(scrollUnitTime(paragraphIndex));
      if (mode === "sentence") setSentenceIndex(paragraphIndex);
      if (theater) setTheaterLine({ paragraphIndex, start: 0, end: (lesson[paragraphIndex] || []).length });
      setPlayMenu(false);
      setMedia(asVideo ? "video" : "audio");
      if (asVideo) setVideoClosed(false);
      setPlayerShown(true);
      setPlayerOpen(!mobile);
      setPlaying(true);
    });
  }

  useLayoutEffect(() => {
    const target = revealTermRef.current;
    if (!target) return undefined;
    if (mode === "sentence") {
      revealTermRef.current = null;
      return undefined;
    }
    if (mode === "page" && !pageStarts) return undefined;
    const root = textRef.current;
    const word = root?.querySelector(`[data-word-id="${target.paragraphIndex}-${target.tokenIndex}"]`);
    if (!root || !word) return undefined;
    if (mode === "page") {
      const y = contentTopWithin(word, root);
      let page = 0;
      pageStarts.forEach((start, index) => {
        if (start <= y + 4) page = index;
      });
      if (page !== pageIndex) {
        setPageIndex(page);
        return undefined;
      }
    } else {
      const rootBox = root.getBoundingClientRect();
      const box = word.getBoundingClientRect();
      const top = root.scrollTop + (box.top - rootBox.top) - (root.clientHeight - box.height) / 2;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
    }
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!cancelled) revealTermRef.current = null;
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [revealPlaying, pageStarts, pageIndex, mode, theater, textLayout, showTranslation, playerOpen, textSize, media, videoClosed]);

  useLayoutEffect(() => {
    if (mode !== "page" || theater || !playerShown) {
      setPageFill(null);
      return undefined;
    }
    const root = textRef.current;
    const column = root?.closest(".page-column");
    if (!root || !column) {
      setPageFill(null);
      return undefined;
    }
    function place() {
      const target = root.querySelector(".scroll-play-target.is-current");
      if (!target) {
        setPageFill(null);
        return;
      }
      const columnBox = column.getBoundingClientRect();
      const flow = root.querySelector(".page-flow");
      const clip = (flow || root).getBoundingClientRect();
      const box = target.getBoundingClientRect();
      if (box.bottom <= clip.top + 0.5 || box.top >= clip.bottom - 0.5) {
        setPageFill(null);
        return;
      }
      const pad = parseFloat(getComputedStyle(target).paddingTop) || 8;
      const top = (box.top < clip.top - 0.5 ? clip.top - pad : box.top) - columnBox.top;
      const bottom = (box.bottom > clip.bottom + 0.5 ? clip.bottom + pad : box.bottom) - columnBox.top;
      const next = {
        top,
        left: box.left - columnBox.left,
        width: box.width,
        height: Math.max(0, bottom - top),
      };
      setPageFill((current) => (
        current
        && Math.abs(current.top - next.top) < 0.5
        && Math.abs(current.left - next.left) < 0.5
        && Math.abs(current.width - next.width) < 0.5
        && Math.abs(current.height - next.height) < 0.5
          ? current
          : next
      ));
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(root);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [mode, theater, playerShown, audioTime, pageIndex, pageStarts, textLayout, showTranslation, textSize, playerOpen, split, media, videoClosed]);

  function openTranslate(text) {
    const url = `https://translate.google.com/?sl=de&tl=en&text=${encodeURIComponent(text)}&op=translate`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  useEffect(() => {
    if (!phrasePick) return undefined;
    function onPointerDown(event) {
      if (event.target.closest?.(".word")) return;
      if (event.target.closest?.(".phrase-tooltip")) return;
      if (event.target.closest?.(".status-snackbar")) return;
      setPhrasePick(null);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") setPhrasePick(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [phrasePick]);

  const activeToken = active ? lesson[active.paragraphIndex][active.tokenIndex] : null;
  const showVideo = lessonHasVideo && media === "video" && !videoClosed;
  const videoFrame = playing ? (videoChrome ? videoPlayingUi : videoPlaying) : videoPausedUi;
  const lynxInPanel = lynxOpen && (!lynxOverlay || lynxReturns);
  const smallPopupOpen = Boolean(
    activeToken
    && active.size !== "medium"
    && active.size !== "large"
    && (panelTabs
      ? showMini && (!panelVisible || panelTab === "term")
      : ((lynxInPanel && !lynxOverlay) ? showMini : (!sidePanel || showMini)))
  );
  const largePopupOpen = Boolean(
    activeToken
    && active.size === "large"
    && !reviewEdit
    && (panelTabs ? !panelVisible && !sidePanel : !wordDockedInSidebar())
  );
  wordPopupOpenRef.current = Boolean(activeToken && (active.size === "medium" || smallPopupOpen || largePopupOpen));
  const sideColumn = panelTabs
    ? !theater && !mobile && panelVisible
    : !mobile && (lynxInPanel || (!theater && (reviewDocked || (sidePanel && !!activeToken))));
  const reviewInPanel = reviewDocked && !reviewOverlay;
  const panelOpen = wide && sideColumn && !reviewOverlay && !lynxOverlay;
  const [panelHeld, setPanelHeld] = useState(false);
  const [panelIn, setPanelIn] = useState(false);
  const [panelArrive, setPanelArrive] = useState(false);
  const overlayWasOpen = useRef(false);

  useEffect(() => {
    if (sideColumn) {
      setPanelHeld(true);
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPanelHeld(false);
      return undefined;
    }
    const id = window.setTimeout(() => setPanelHeld(false), 360);
    return () => window.clearTimeout(id);
  }, [sideColumn]);

  useEffect(() => {
    if (!panelOpen) {
      setPanelIn(false);
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPanelIn(true);
      return undefined;
    }
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setPanelIn(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [panelOpen]);

  useEffect(() => {
    const overlayOpen = reviewOverlay || lynxOverlay;
    if (overlayOpen) {
      overlayWasOpen.current = true;
      setPanelArrive(false);
      return undefined;
    }
    if (!overlayWasOpen.current || !sideColumn) return undefined;
    overlayWasOpen.current = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    setPanelArrive(true);
    const id = window.setTimeout(() => setPanelArrive(false), 200);
    return () => window.clearTimeout(id);
  }, [reviewOverlay, lynxOverlay, sideColumn]);

  useEffect(() => {
    if (!lynxOpen || !lynxOverlay || mobile) return undefined;
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      closeLynxDialog();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lynxOpen, lynxOverlay, mobile, lynxReturns, wide, theater, panelTabs]);
  const sideBySide = split && wide && (!sideColumn || roomy);
  function toggleLoopAudio() {
    setLoopAudio((on) => {
      const next = !on;
      if (next) setAutoAdvance(false);
      return next;
    });
  }

  function toggleAutoAdvance() {
    setAutoAdvance((on) => {
      const next = !on;
      if (next) setLoopAudio(false);
      return next;
    });
  }

  const audioMenuProps = {
    loopAudio,
    onLoopAudio: toggleLoopAudio,
    showLoop: true,
    autoAdvance,
    onAutoAdvance: toggleAutoAdvance,
    showSpeed: true,
    showTimer: true,
    theater,
    onTheater: toggleTheater,
    showTheater: lessonHasVideo,
    layoutSideBySide: split,
    onChangeLayout: chooseLayout,
    showLayout: lessonHasVideo && wide && !theater,
    syncText,
    onSyncText: () => setSyncText((on) => !on),
    onOpenLynx: () => {
      setPlayerMenu(false);
      openLynx();
    },
    onClose: () => setPlayerMenu(false),
  };
  const savedOpen = active?.phrase?.savedId
    ? savedPhrases.find((phrase) => phrase.id === active.phrase.savedId)
    : null;
  const pendingPhrase = active?.phrase && !active.phrase.savedId ? active.phrase : null;
  const termText = (savedOpen || pendingPhrase)?.text || activeToken?.value || "";
  const wordChoices = activeToken ? meaningChoices(activeToken.value) : [];
  let activeMeaning = savedOpen?.meaning
    || (pendingPhrase && !pendingPhrase.invalid ? pendingPhrase.suggestions?.[0] : "")
    || activeToken?.meaning
    || (activeToken ? formatMeanings(activeToken.value) : "");
  if (termText && activeMeaning.trim().toLowerCase() === termText.trim().toLowerCase()) {
    activeMeaning = (pendingPhrase?.suggestions?.[0] || wordChoices[0] || activeMeaning);
  }
  const activeStatus = savedOpen?.status || activeToken?.status || "New";
  const activeIsNew = pendingPhrase ? !pendingPhrase.invalid : activeToken?.kind === "new";
  const activeSuggestions = pendingPhrase
    ? pendingPhrase.suggestions.slice(0, 2)
    : wordChoices.slice(0, 2);
  const largeTerm = termText;
  const largeMeanings = savedOpen
    ? (Array.isArray(savedOpen.meanings) ? savedOpen.meanings : (savedOpen.meaning ? [savedOpen.meaning] : []))
    : activeToken
      ? (Array.isArray(activeToken.meanings)
        ? activeToken.meanings
        : (activeToken.meaning ? [activeToken.meaning] : meaningsFor(activeToken.value)))
      : [];
  const selectStatus = activeIsNew || largeMeanings.length > 0;
  const largeSuggestions = pendingPhrase
    ? pendingPhrase.suggestions
    : wordChoices.slice(0, 4);
  const sentencePoint = active?.phrase?.start || (
    active ? { paragraphIndex: active.paragraphIndex, tokenIndex: active.tokenIndex } : null
  );
  const sentence = sentencePoint
    ? sentenceFor(lesson, sentencePoint.paragraphIndex, sentencePoint.tokenIndex)
    : { text: "", translation: "" };
  const largeSentenceWords = sentencePoint
    ? sentenceWords(lesson, sentencePoint.paragraphIndex, sentencePoint.tokenIndex).map((token) => ({
      term: token.value,
      meaning: token.meaning || formatMeanings(token.value),
      status: token.kind === "new" ? "Blue" : token.kind === "ignored" ? "Ignored" : (token.status || "Known"),
    }))
    : [];
  const largePastEncounters = sentencePoint && !activeIsNew
    ? pastSentences(lesson, sentencePoint.paragraphIndex, largeTerm)
    : [];
  const largeGlossary = pendingPhrase
    ? pendingPhrase.suggestions
    : wordChoices;

  function markAt(paragraphIndex, tokenIndex) {
    const saved = savedPhrases.find((phrase) => phraseCovers(phrase, paragraphIndex, tokenIndex));
    const pending = active?.phrase && phraseCovers(active.phrase, paragraphIndex, tokenIndex)
      ? active.phrase
      : null;
    if (pending && !pending.savedId) {
      return { key: "pending", kind: pending.invalid ? "invalid" : "new", level: null };
    }
    const source = pending?.savedId
      ? savedPhrases.find((phrase) => phrase.id === pending.savedId) || saved
      : saved;
    if (!source) return null;
    return { key: `saved-${source.id}`, kind: source.kind, level: source.level };
  }

  function renderToken(token, paragraphIndex, tokenIndex) {
    if (token.type !== "word") return <span key={tokenIndex} data-token-index={tokenIndex}>{token.value}</span>;
    const picking = phrasePick?.paragraphIndex === paragraphIndex && phrasePick?.tokenIndex === tokenIndex;
    const open = active?.paragraphIndex === paragraphIndex && active?.tokenIndex === tokenIndex;
    return (
      <span
        key={tokenIndex}
        className={`${wordClassName(token)}${open ? " is-open" : ""}${picking ? " is-phrase-anchor" : ""}`}
        data-token-index={tokenIndex}
        data-word-id={`${paragraphIndex}-${tokenIndex}`}
        role="button"
        tabIndex={0}
        onPointerDown={(event) => handlePointerDown(event, paragraphIndex, tokenIndex)}
        onContextMenu={(event) => event.preventDefault()}
        onClick={(event) => handleWordClick(event, paragraphIndex, tokenIndex)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleWordClick(event, paragraphIndex, tokenIndex);
          }
        }}
      >
        {token.value}
      </span>
    );
  }

  function renderParagraph(paragraphIndex) {
    const tokens = lesson[paragraphIndex];
    const nodes = [];
    let tokenIndex = 0;
    while (tokenIndex < tokens.length) {
      const mark = markAt(paragraphIndex, tokenIndex);
      if (!mark) {
        nodes.push(renderToken(tokens[tokenIndex], paragraphIndex, tokenIndex));
        tokenIndex += 1;
        continue;
      }
      const chunk = [];
      const { key, kind, level } = mark;
      const start = tokenIndex;
      while (tokenIndex < tokens.length) {
        const next = markAt(paragraphIndex, tokenIndex);
        if (!next || next.key !== key) break;
        chunk.push(renderToken(tokens[tokenIndex], paragraphIndex, tokenIndex));
        tokenIndex += 1;
      }
      nodes.push(
        <span
          key={`${key}-${start}`}
          className="phrase-range"
          data-kind={kind}
          data-level={level || undefined}
        >
          {chunk}
        </span>,
      );
    }
    return nodes;
  }

  function renderSlice(paragraphIndex, start, end) {
    const tokens = lesson[paragraphIndex] || [];
    const nodes = [];
    let tokenIndex = start;
    const last = Math.min(end, tokens.length);
    while (tokenIndex < last) {
      const mark = markAt(paragraphIndex, tokenIndex);
      if (!mark) {
        nodes.push(renderToken(tokens[tokenIndex], paragraphIndex, tokenIndex));
        tokenIndex += 1;
        continue;
      }
      const chunk = [];
      const { key, kind, level } = mark;
      const chunkStart = tokenIndex;
      while (tokenIndex < last) {
        const next = markAt(paragraphIndex, tokenIndex);
        if (!next || next.key !== key) break;
        chunk.push(renderToken(tokens[tokenIndex], paragraphIndex, tokenIndex));
        tokenIndex += 1;
      }
      nodes.push(
        <span
          key={`${key}-${chunkStart}`}
          className="phrase-range"
          data-kind={kind}
          data-level={level || undefined}
        >
          {chunk}
        </span>,
      );
    }
    return nodes;
  }

  const atPageEnd = mode === "page" && pageStarts !== null && pageIndex >= pageStarts.length - 1;
  const atSentenceEnd = mode === "sentence" && sentenceIndex >= lesson.length - 1;
  const showComplete = !theater && (atPageEnd || atSentenceEnd);

  return (
    <div
      className={`reader${theater ? " is-theater" : ""}${playerOpen ? " is-player-open" : ""}`}
      style={{
        "--lesson-size": `${TEXT_SIZES[textSize]}px`,
        "--lesson-line": `${TEXT_SIZES[textSize] * 2}px`,
        "--translation-size": `${translationSizeFor(textSize)}px`,
        "--translation-line": `${translationSizeFor(textSize) * 1.25}px`,
        "--term-size": `${listTextSize(textSize, 1, 16, 24)}px`,
        "--term-line": `${listTextSize(textSize, 1, 16, 24) * 1.25}px`,
        "--meaning-size": `${listTextSize(textSize, 2, 14, 24)}px`,
        "--meaning-line": `${(listTextSize(textSize, 2, 14, 24) * 18) / 14}px`,
      }}
    >
      <div className="reader-body" ref={theaterScopeRef}>
      <header className="reader-header">
        <div className="logo-slot">
          <button type="button" className="logo-button" aria-label="LingQ">
            <img src={logo} alt="" width={27} height={27} />
          </button>
        </div>

        <div className="header-main">
          <div className="lesson-heading">
            <LessonSection {...lessonCounts(lesson)} />
          </div>

          <div className="status-pills">
            <span className="stats-anchor">
              <button type="button" className={`status-pill${statsOpen ? " is-open" : ""}`} aria-expanded={statsOpen} onClick={() => setStatsOpen((open) => !open)}>
                <span className="pill-stat">
                  <img src={streakIcon} alt="" width={13} height={18} />
                  <span>3 Day</span>
                </span>
                <span className="pill-stat">
                  <span className="pill-coin-slot">
                    <img
                      src={coinIcon}
                      alt=""
                      width={16}
                      height={16}
                      className={tickerCount == null ? undefined : "is-hidden"}
                      aria-hidden={tickerCount != null}
                    />
                    <span className={`pill-ticker-dot${tickerCount == null ? " is-hidden" : ""}`} aria-hidden={tickerCount == null}>
                      <span className="pill-ticker-window">
                        {tickerLeaving != null ? (
                          <span className="pill-ticker-count is-leaving" key={`out-${tickerLeaving}`}>{tickerLeaving}</span>
                        ) : null}
                        <span className="pill-ticker-count" key={tickerCount}>{tickerCount}</span>
                      </span>
                    </span>
                  </span>
                  <span>10/50</span>
                </span>
                <ChevronDown size={14} strokeWidth={1.33} absoluteStrokeWidth aria-hidden="true" />
              </button>
              {statsOpen ? (
                <StatsPanel
                  onClose={() => setStatsOpen(false)}
                  terms={passedTerms}
                  onOpenTerms={() => {
                    listEnding.current = false;
                    setListEdited(false);
                    setMoveChoice(prefsRef.current.splitDefault);
                    setProgressPrompt("stats");
                  }}
                />
              ) : null}
            </span>

            <button type="button" className="status-pill language-pill">
              <span className="pill-stat">
                <img className="language-flag" src={flagIcon} alt="" width={21} height={16} />
                <span>3050</span>
              </span>
              <ChevronDown size={14} strokeWidth={1.33} absoluteStrokeWidth aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="reader-content">
        <div className="reader-stage">
        <div className="reader-stage-main">
        <div className="reader-chrome">
          <div className="progress" aria-hidden="true">
            <div className="progress-track" />
            <div className="progress-fill" />
          </div>
          <button type="button" className="icon-button chrome-exit" aria-label="Exit lesson" onClick={requestExit}>
            <LogOut className="chrome-exit-icon" size={24} strokeWidth={1.5} absoluteStrokeWidth />
          </button>
          <div className="chrome-actions">
            <span className="chrome-menu-anchor">
              <button type="button" className="icon-button" aria-label="Text settings" aria-expanded={chromeMenu === "theme"} onClick={() => setChromeMenu((current) => (current === "theme" ? null : "theme"))}>
                <CaseSensitive size={24} strokeWidth={1.5} absoluteStrokeWidth />
              </button>
              {chromeMenu === "theme" ? (
                <ThemeMenu theme={theme} onTheme={setTheme} font={fontStyle} onFont={setFontStyle} textSize={textSize} onTextSize={setTextSize} onClose={() => setChromeMenu(null)} />
              ) : null}
            </span>
            <span className="chrome-menu-anchor">
              <button type="button" className="icon-button" aria-label="More options" aria-expanded={chromeMenu === "more"} onClick={() => setChromeMenu((current) => (current === "more" ? null : "more"))}>
                <EllipsisVertical size={24} strokeWidth={1.5} absoluteStrokeWidth />
              </button>
              {chromeMenu === "more" ? (
                <ReaderOptionsMenu
                  mode={mode}
                  showTranslation={showTranslation}
                  onToggleTranslation={() => {
                    setShowTranslation((open) => {
                      const next = !open;
                      if (next && mode !== "sentence") setTextLayout("sentences");
                      return next;
                    });
                  }}
                  showDictionary={showDictionary}
                  onToggleDictionary={() => {
                    setShowDictionary((open) => !open);
                    setTermMenu(null);
                  }}
                  textLayout={textLayout}
                  onTextLayout={() => {
                    setTextLayout((current) => {
                      const next = current === "sentences" ? "paragraphs" : "sentences";
                      if (next === "paragraphs") setShowTranslation(false);
                      return next;
                    });
                  }}
                  autoAdvance={autoAdvance}
                  onToggleAutoAdvance={toggleAutoAdvance}
                  onOpenDemo={() => {
                    setChromeMenu(null);
                    setDemoSettings(true);
                  }}
                  onOpenSettings={openAccumulatorSettings}
                  onOpenLynx={() => {
                    setChromeMenu(null);
                    openLynx();
                  }}
                  onClose={() => setChromeMenu(null)}
                />
              ) : null}
            </span>
            <button
              type="button"
              className="icon-button panel-button"
              aria-label={sideColumn ? "Close side panel" : "Open side panel"}
              aria-pressed={sideColumn}
              onClick={toggleSidePanel}
            >
              <PanelRight size={24} strokeWidth={1.5} absoluteStrokeWidth />
            </button>
          </div>
        </div>

        <div className={`lesson-area${mode === "page" ? "" : ` is-${mode}`}${showVideo ? " has-video" : ""}${showVideo && sideBySide && !theater ? " is-side" : ""}${showComplete && mode === "sentence" ? " is-complete" : ""}`} onPointerDown={onLessonPointerDown}>
          <div className="page-control">
            <button
              type="button"
              className="page-button"
              aria-label={mode === "sentence" ? "Previous sentence" : "Previous page"}
              onClick={() => {
                if (mode === "sentence") setSentenceIndex((index) => Math.max(0, index - 1));
                if (mode === "page") setPageIndex((index) => Math.max(0, index - 1));
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.36} absoluteStrokeWidth />
            </button>
          </div>

          <div className="page-column">
          {showVideo ? (
            <div
              className={`lesson-video${playing ? "" : " is-paused"}`}
              onMouseEnter={() => setVideoHovered(true)}
              onMouseLeave={() => setVideoHovered(false)}
            >
              {theater ? (
                <>
                  <div className="theater-picture">
                    <img className="theater-still" src={theaterVideo} alt="" />
                    <button type="button" className="yt-play" aria-label="Play" onClick={() => setPlayback(true)}>
                      <Play size={36} strokeWidth={2.5} absoluteStrokeWidth />
                    </button>
                  </div>
                  <div className="yt-header">
                    <img className="yt-channel" src={theaterChannel} alt="" />
                    <div className="yt-meta">
                      <p className="yt-title">Mehrere Sprachen auf einmal lernen?! Wie lange jeden Tag lernen?</p>
                      <p className="yt-channel-name">Polyglot Akademie – Sprachen Lernen</p>
                    </div>
                  </div>
                  <div className="yt-tools" aria-hidden="true">
                    <Reply className="yt-share" size={24} strokeWidth={1.75} absoluteStrokeWidth />
                    <Clock size={24} strokeWidth={1.75} absoluteStrokeWidth />
                  </div>
                  <div className="yt-end" aria-hidden="true">
                    <div className="yt-suggest">
                      <p>Weitere Videos</p>
                      <img src={theaterSuggested} alt="" />
                    </div>
                    <img className="yt-logo" src={youtubeWordmark} alt="" />
                  </div>
                </>
              ) : (
                <>
                  <img src={videoFrame} alt="" />
                  <button type="button" className="lesson-video-hit" aria-label={playing ? "Pause" : "Play"} onClick={onVideoPress} />
                </>
              )}
            </div>
          ) : null}
          <div className="page-control is-with-text">
            <button
              type="button"
              className="page-button"
              aria-label={mode === "sentence" ? "Previous sentence" : "Previous page"}
              onClick={() => {
                if (mode === "sentence") setSentenceIndex((index) => Math.max(0, index - 1));
                if (mode === "page") setPageIndex((index) => Math.max(0, index - 1));
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.36} absoluteStrokeWidth />
            </button>
          </div>
          {pageFill ? (
            <div
              className="page-play-fill"
              aria-hidden="true"
              style={{ top: pageFill.top, left: pageFill.left, width: pageFill.width, height: pageFill.height }}
            />
          ) : null}
          <article className="page-text" lang="de" ref={textRef}>
            {theater && theaterLine ? (
              <div className="theater-caption">
                <p className="theater-line theater-measure" aria-hidden="true">
                  {renderSlice(theaterLine.paragraphIndex, theaterLine.start, theaterLine.end)}
                </p>
                <p className="theater-line">
                  {renderSlice(theaterLine.paragraphIndex, theaterLine.start, theaterView?.end ?? theaterLine.end)}
                </p>
                {showTranslation && theaterView?.translation ? <p className="theater-translation">{theaterView.translation}</p> : null}
              </div>
            ) : null}
            {theater ? null : mode === "scroll" || (showVideo && mode === "sentence") ? <div className="video-text-fade" aria-hidden="true" /> : null}
            {theater || mode !== "sentence" ? null : (
              <div className="sentence-view">
                <div className="sentence-stage">
                <div className="sentence-block">
                  <p
                    className={`sentence-original${playerShown && scrollUnitForTime("sentences", audioTime) === sentenceIndex ? " is-current" : ""}${playerShown ? " is-selectable" : ""}`}
                    onClick={(event) => {
                      if (!playerShown || phrasePick || event.target.closest?.(".word") || scrollSeekLock.current) return;
                      playFromScrollUnit(sentenceIndex);
                    }}
                  >
                    {renderParagraph(sentenceIndex)}
                  </p>
                </div>
                <div className="sentence-below">
                  {sentenceShowsTranslation ? <p className="sentence-translation">{sentenceFor(lesson, sentenceIndex, 0).translation}</p> : null}
                  <div className="sentence-actions">
                    <button
                      type="button"
                      className={`sentence-translate${sentenceShowsTranslation ? " is-on" : ""}`}
                      aria-pressed={sentenceShowsTranslation}
                      aria-label={sentenceShowsTranslation ? "Hide translation" : "Show translation"}
                      onClick={() => setSentencePeek((open) => !open)}
                    >
                      <Languages size={18} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  </div>
                {showDictionary ? <div className="sentence-terms" ref={termsRef}>
                  {lesson[sentenceIndex].flatMap((token, tokenIndex) => {
                    if (token.type !== "word") return [];
                    const pending = active?.phrase && !active.phrase.savedId && phraseCovers(active.phrase, sentenceIndex, tokenIndex)
                      ? active.phrase
                      : null;
                    const phrase = pending || savedPhrases.find((item) => phraseCovers(item, sentenceIndex, tokenIndex));
                    if (phrase) {
                      if (phrase.start.tokenIndex !== tokenIndex) return [];
                      const bluePhrase = !phrase.id && !phrase.savedId;
                      if (phrase.invalid || (!bluePhrase && (phrase.kind !== "lingq" || phrase.level < 1 || phrase.level > 3))) return [];
                      const menuKey = bluePhrase ? "phrase-pending" : `phrase-${phrase.id}`;
                      return [(
                        <div
                          className="term-card"
                          key={menuKey}
                          data-term-key={menuKey}
                          role="button"
                          tabIndex={0}
                          onClick={() => openTerm(sentenceIndex, tokenIndex, phrase)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              openTerm(sentenceIndex, tokenIndex, phrase);
                            }
                          }}
                        >
                          <span data-term-status={menuKey} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()}>
                            <StatusButton
                              status={bluePhrase ? "Blue" : phrase.status}
                              state="focus"
                              onClick={() => setTermMenu((current) => (current?.key === menuKey ? null : {
                                key: menuKey,
                                paragraphIndex: sentenceIndex,
                                tokenIndex,
                                phraseId: bluePhrase ? "pending" : phrase.id,
                              }))}
                            />
                          </span>
                          <span className="term-card-text">
                            <span className="term-card-term">{phrase.text}</span>
                            <span className="term-card-meaning">{phrase.meaning || phrase.suggestions?.[0]}</span>
                          </span>
                        </div>
                      )];
                    }
                    if (token.kind !== "new" && (token.kind !== "lingq" || token.level < 1 || token.level > 3)) return [];
                    const menuKey = `word-${sentenceIndex}-${tokenIndex}`;
                    return [(
                      <div
                        className="term-card"
                        key={menuKey}
                        data-term-key={menuKey}
                        role="button"
                        tabIndex={0}
                        onClick={() => openTerm(sentenceIndex, tokenIndex, null)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            openTerm(sentenceIndex, tokenIndex, null);
                          }
                        }}
                      >
                        <span data-term-status={menuKey} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()}>
                            <StatusButton
                              status={token.kind === "new" ? "Blue" : token.status}
                              state="focus"
                            onClick={() => setTermMenu((current) => (current?.key === menuKey ? null : {
                              key: menuKey,
                              paragraphIndex: sentenceIndex,
                              tokenIndex,
                              phraseId: null,
                            }))}
                          />
                        </span>
                        <span className="term-card-text">
                          <span className="term-card-term">{token.value}</span>
                          <span className="term-card-meaning">{token.meaning || meaningsFor(token.value)[0]}</span>
                        </span>
                      </div>
                    )];
                  })}
                </div> : null}
                </div>
                </div>
                {showDictionary && termMenu ? (
                  <TermStatusMenu
                    anchorKey={termMenu.key}
                    status={(() => {
                      if (termMenu.phraseId === "pending") return "Blue";
                      if (termMenu.phraseId) return savedPhrases.find((item) => item.id === termMenu.phraseId)?.status || "New";
                      const listed = lesson[termMenu.paragraphIndex][termMenu.tokenIndex];
                      return listed.kind === "new" ? "Blue" : listed.status;
                    })()}
                    onStatus={(status) => changeTermStatus(termMenu.paragraphIndex, termMenu.tokenIndex, status, termMenu.phraseId)}
                    onClose={() => setTermMenu(null)}
                  />
                ) : null}
              </div>
            )}
            {theater || mode === "sentence" ? null : (() => {
              const pageSource = lesson.slice(0, PAGE_COUNT);
              const paragraphs = mode === "scroll" ? lesson : pageSource;
              const units = textLayout === "paragraphs"
                ? PARAGRAPH_GROUPS
                : paragraphs.map((_, index) => [index]);
              const pageOffset = mode === "page" ? (pageStarts?.[pageIndex] ?? 0) : 0;
              const pageEnd = mode === "page" ? pageStarts?.[pageIndex + 1] : undefined;
              return (
              <div
                className="page-flow"
                style={mode === "page" ? {
                  height: pageEnd != null ? pageEnd - pageOffset : undefined,
                  maxHeight: "100%",
                  overflow: "hidden",
                } : undefined}
              >
              <div
                className="page-flow-shift"
                style={mode === "page" ? { transform: `translateY(-${pageOffset}px)` } : undefined}
              >
              {units.map((indexes) => {
              const key = indexes[0];
              const currentKey = scrollUnitForTime(textLayout, audioTime);
              const playTarget = mode === "scroll" || mode === "page" ? {
                className: `scroll-play-target${playerShown && key === currentKey ? " is-current" : ""}${playerShown ? " is-selectable" : ""}`,
                onClick: (event) => {
                  if (!playerShown || phrasePick || event.target.closest?.(".word") || scrollSeekLock.current) return;
                  playFromScrollUnit(key);
                },
              } : {};
              if (textLayout === "sentences") {
                const paragraphIndex = indexes[0];
                const nodes = renderParagraph(paragraphIndex);
                if (showTranslation) {
                  return (
                    <div
                      className={`scroll-sentence${playTarget.className ? ` ${playTarget.className}` : ""}`}
                      key={key}
                      data-sentence={paragraphIndex}
                      data-page-paragraph={mode === "page" ? paragraphIndex : undefined}
                      onClick={playTarget.onClick}
                    >
                      <p>{nodes}</p>
                      <p className="sentence-translation">{sentenceFor(lesson, paragraphIndex, 0).translation}</p>
                    </div>
                  );
                }
                return (
                  <p key={key} data-sentence={paragraphIndex} data-page-paragraph={mode === "page" ? paragraphIndex : undefined} {...playTarget}>
                    {nodes}
                  </p>
                );
              }
              return (
                <p key={key} data-sentence={key} data-page-paragraph={mode === "page" ? key : undefined} {...playTarget}>
                  {indexes.map((paragraphIndex, index) => (
                    <span key={paragraphIndex}>
                      {index > 0 ? " " : null}
                      {renderParagraph(paragraphIndex)}
                    </span>
                  ))}
                </p>
              );
            })}
              </div>
              </div>
              );
            })()}
            {theater || mode !== "scroll" ? null : (
              <div className={`finish-lesson${atScrollEnd ? " is-visible" : ""}`}>
                <button type="button" className="complete-lesson-button" onClick={requestFinish}>
                  <CircleCheck size={20} strokeWidth={1.5} absoluteStrokeWidth />
                  Finish Lesson
                </button>
              </div>
            )}
            {activeToken && active.size !== "medium" && active.size !== "large" && (panelTabs ? showMini && (!panelVisible || panelTab === "term") : ((lynxInPanel && !lynxOverlay) ? showMini : (!sidePanel || showMini))) ? (
              <WidgetSmall
                anchorId={`${active.paragraphIndex}-${active.tokenIndex}`}
                boundaryRef={textRef}
                status={activeStatus}
                selectStatus={selectStatus}
                meaning={activeMeaning}
                mode={active.mode}
                isNew={activeIsNew}
                hideChevron={panelTabs ? panelVisible : (wordTakesSidebar() || reviewActivityDocked() || lynxDockedInPanel() || wordOverReview || wordOverLynx)}
                onMode={(mode) => setActive((current) => (current ? { ...current, mode } : current))}
                onStatus={handleStatusChange}
                onClose={() => {
                  if (wordDockedInSidebar() || wordOverReview || wordOverLynx) setShowMini(false);
                  else setActive(null);
                }}
                onOpenLarge={openLarge}
              />
            ) : null}
            {activeToken && active.size === "medium" ? (
              <WidgetMedium
                anchorId={`${active.paragraphIndex}-${active.tokenIndex}`}
                boundaryRef={textRef}
                status={activeStatus}
                selectStatus={selectStatus}
                meaning={activeMeaning}
                suggestions={activeSuggestions}
                isNew={activeIsNew}
                isPhrase={Boolean(pendingPhrase)}
                phraseError={pendingPhrase?.invalid ? pendingPhrase.text : null}
                onStatus={handleStatusChange}
                onChooseMeaning={chooseMeaning}
                onSelectPhrase={startPhraseSelect}
                onFromHere={startFromHere}
                onTranslate={openTranslate}
                onClose={() => {
                  if (panelTabs ? panelVisible && panelTab === "term" : (wordDockedInSidebar() || wordOverReview || wordOverLynx)) {
                    setActive((current) => (current?.size === "medium" ? { ...current, size: "small" } : current));
                    setShowMini(true);
                    return;
                  }
                  setActive(null);
                }}
                onOpenLarge={openLarge}
                hideChevron={panelTabs ? panelVisible : (wordTakesSidebar() || wordOverReview || wordOverLynx)}
                fullStatusBar={fullStatusBar}
              />
            ) : null}
          </article>
          {!theater && mode === "scroll" ? <div className="scroll-text-fade" aria-hidden="true" /> : null}
          {showComplete ? (
            <div className={`complete-lesson${mode === "sentence" ? " is-float" : ""}`}>
              <div className="complete-lesson-anchor">
                <button type="button" className="complete-lesson-button" onClick={requestFinish}>
                  <CircleCheck size={20} strokeWidth={1.5} absoluteStrokeWidth />
                  Finish Lesson
                </button>
              </div>
            </div>
          ) : null}
          {phrasePick ? (
            <div className="phrase-tooltip" role="status">
              <MousePointerClick size={18} strokeWidth={1.33} absoluteStrokeWidth aria-hidden="true" />
              <p>Select another word to create a phrase.</p>
            </div>
          ) : null}
          {activeToken && active.size === "large" && !reviewEdit && (panelTabs ? !panelVisible && !sidePanel : !wordDockedInSidebar()) ? (
            <WidgetLarge
              term={largeTerm}
              meanings={largeMeanings}
              suggestions={largeSuggestions}
              glossary={largeGlossary}
              isNew={activeIsNew}
              sentence={sentence.text}
              sentenceTranslation={sentence.translation}
              sentenceWords={largeSentenceWords}
              pastEncounters={largePastEncounters}
              status={activeStatus}
              selectStatus={selectStatus}
              onStatus={handleStatusChange}
              onChooseMeaning={chooseMeaning}
              onUpdateMeanings={updateMeanings}
              onClose={() => setActive(null)}
              onDismiss={() => setActive(null)}
              docked={false}
            />
          ) : null}
          {snackbar?.message ? (
            <div className={`status-snackbar is-message${snackbar.leaving ? " is-leaving" : ""}`} role="status">{snackbar.message}</div>
          ) : snackbar ? (
            <button type="button" className={`status-snackbar${snackbar.leaving ? " is-leaving" : ""}`} onClick={undoSnackbar}>
              <StatusButton status={snackbar.status} state="focus" />
              <span className="status-snackbar-label">{snackbar.status}</span>
              <span className="status-snackbar-undo">
                <Undo2 size={16} strokeWidth={1.33} absoluteStrokeWidth aria-hidden="true" />
              </span>
            </button>
          ) : null}
          {(mode === "scroll" || mode === "page" || mode === "sentence") && !theater ? (
            <button
              type="button"
              className={`scroll-sync${playing && (mode === "sentence" ? scrollUnitForTime("sentences", audioTime) !== sentenceIndex : playingOutOfView) ? " is-in" : ""}${(mode === "page" || mode === "sentence") ? ((mode === "sentence" ? scrollUnitForTime("sentences", audioTime) < sentenceIndex : syncPointsUp) ? " is-back" : " is-forward") : ""}${(mode === "page" || mode === "sentence") && showComplete ? " is-above-finish" : ""}`}
              onClick={syncPlayingText}
            >
              {(mode === "page" || mode === "sentence") && (mode === "sentence" ? scrollUnitForTime("sentences", audioTime) < sentenceIndex : syncPointsUp)
                ? <ArrowLeft size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                : <AudioLines size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />}
              Sync
              {(mode === "page" || mode === "sentence") && (mode === "sentence" ? scrollUnitForTime("sentences", audioTime) < sentenceIndex : syncPointsUp)
                ? <AudioLines size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                : (mode === "page" || mode === "sentence")
                  ? <ArrowRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                  : syncPointsUp
                    ? <ArrowUp size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                    : <ArrowDown size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />}
            </button>
          ) : null}
          </div>

          <div className="page-control">
            <button
              type="button"
              className="page-button"
              aria-label={mode === "sentence" ? "Next sentence" : "Next page"}
              disabled={atPageEnd || atSentenceEnd}
              onClick={() => {
                if (mode === "sentence") setSentenceIndex((index) => Math.min(lesson.length - 1, index + 1));
                if (mode === "page") setPageIndex((index) => Math.min((pageStarts?.length ?? 1) - 1, index + 1));
              }}
            >
              <ChevronRight size={16} strokeWidth={1.36} absoluteStrokeWidth />
            </button>
          </div>
        </div>
        <footer ref={footerRef} className={`reader-footer${playerOpen ? " is-player-open" : ""}`}>
          {playerOpen ? (
            <div className="audio-bar" role="group" aria-label="Lesson audio">
              <PlayerDragHandle label={mobile ? "Collapse player" : "Close player"} onDragDown={mobile ? collapsePlayer : dismissPlayer} />
              <AudioTimeline
                time={audioTime}
                duration={AUDIO_DURATION}
                scrubbing={scrubbing}
                onScrub={setAudioTime}
                onScrubbing={setScrubbing}
              />
              <div className={`audio-bar-row audio-bar-desktop${playerLayout === "default" ? "" : " is-centered"}${playerLayout === "light" ? " is-light" : ""}`} ref={desktopPlayerRef}>
                {playerLayout === "light" ? (
                  <>
                    <div className="audio-bar-side is-left">
                      <div className="audio-bar-edge-tools">
                        <span className="player-menu-anchor">
                          <button type="button" className="audio-bar-control" aria-label="More audio options" aria-expanded={playerMenu} onClick={() => setPlayerMenu((open) => !open)}>
                            <EllipsisVertical size={20} strokeWidth={1.5} absoluteStrokeWidth />
                          </button>
                          {playerMenu ? (
                            <PlayerOptionsMenu {...audioMenuProps} />
                          ) : null}
                        </span>
                        {lessonHasVideo ? (
                          <button type="button" className={`audio-bar-control audio-bar-theater${theater ? " is-on" : ""}`} data-playback="theater" hidden={droppedPlayback.includes("theater")} aria-label={theater ? "Exit theater mode" : "Theater mode"} aria-pressed={theater} onClick={toggleTheater}>
                            {theater ? <Minimize size={20} strokeWidth={1.5} absoluteStrokeWidth /> : <Maximize size={20} strokeWidth={1.5} absoluteStrokeWidth />}
                          </button>
                        ) : null}
                        {lessonHasVideo && !theater && wide ? (
                          <button type="button" className="audio-bar-control" data-playback="layout" hidden={droppedPlayback.includes("layout")} aria-label={split ? "Landscape" : "Portrait"} onClick={() => chooseLayout(!split)}>
                            <Rows2 className={`audio-bar-layout-icon${split ? " is-landscape" : ""}`} size={20} strokeWidth={1.5} absoluteStrokeWidth />
                          </button>
                        ) : null}
                        <div className="audio-bar-playback">
                          <button type="button" className={`audio-bar-control audio-bar-loop${loopAudio ? " is-on" : ""}`} data-playback="loop" hidden={droppedPlayback.includes("loop")} aria-label="Loop audio" aria-pressed={loopAudio} onClick={toggleLoopAudio}>
                            <Repeat2 size={20} strokeWidth={1.5} absoluteStrokeWidth />
                          </button>
                          {mode === "page" || mode === "sentence" ? (
                            <button type="button" className={`audio-bar-control audio-bar-advance${autoAdvance ? " is-on" : ""}`} data-playback="advance" hidden={droppedPlayback.includes("advance")} aria-label="Auto-advance" aria-pressed={autoAdvance} onClick={toggleAutoAdvance}>
                              <StepForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                            </button>
                          ) : null}
                          <button type="button" className="audio-bar-speed" data-playback="speed" hidden={droppedPlayback.includes("speed")} aria-label="Playback speed">1x</button>
                          <button type="button" className="audio-bar-control audio-bar-timer" data-playback="timer" hidden={droppedPlayback.includes("timer")} aria-label="Timer">
                            <Timer size={20} strokeWidth={1.5} absoluteStrokeWidth />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="audio-bar-center">
                      {inPlaylist ? (
                        <button type="button" className="audio-bar-control audio-bar-lesson-skip" aria-label="Previous lesson" disabled={playlistLesson <= 1} onClick={() => setPlaylistLesson((lesson) => Math.max(1, lesson - 1))}>
                          <SkipBack size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                      <SkipControl direction="back" seconds={skipBack} onSeconds={setSkipBack} className="audio-bar-control audio-bar-back" />
                      <button type="button" className="audio-bar-pause" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlayback(!playing)}>
                        {playing ? <Pause size={24} strokeWidth={1.5} absoluteStrokeWidth /> : <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />}
                      </button>
                      <SkipControl direction="forward" seconds={skipForward} onSeconds={setSkipForward} className="audio-bar-control audio-bar-forward" />
                      {inPlaylist ? (
                        <button type="button" className="audio-bar-control audio-bar-lesson-skip" aria-label="Next lesson" disabled={playlistLesson >= 20} onClick={() => setPlaylistLesson((lesson) => Math.min(20, lesson + 1))}>
                          <SkipForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                    </div>
                    <div className="audio-bar-side is-right">
                      <div className="audio-bar-edge-tools">
                        <div className="audio-bar-nav">
                          <div className={`audio-bar-reading${theater ? " is-hidden" : ""}`} inert={theater ? true : undefined}>
                            <div className="audio-bar-reading-clip">
                              <span className="mode-anchor">
                                <button type="button" className="audio-bar-mode" aria-label="Reading mode" aria-expanded={modeMenu} onClick={() => setModeMenu((open) => !open)}>
                                  {modeIcon(mode, 24)}
                                </button>
                                {modeMenu ? <ModeMenu mode={mode} onChoose={chooseMode} /> : null}
                              </span>
                            </div>
                          </div>
                          {theater ? null : (
                            <span className="vocab-split audio-bar-vocab">
                              <button type="button" className="vocab-button" aria-label="Vocabulary" onClick={startDefaultReview}>
                                <span className="audio-bar-vocab-mark">
                                  <img className="is-light" src={reviewIcon} alt="" width={24} height={24} />
                                  <img className="is-dark" src={reviewIconOnDark} alt="" width={24} height={24} />
                                </span>
                              </button>
                            </span>
                          )}
                          <button type="button" className="audio-bar-lynx" aria-label={lynxOpen ? "Close Lynx" : "Ask Lynx AI"} aria-pressed={lynxOpen} onClick={toggleLynx}>
                            <span className="audio-bar-lynx-mark">
                              <img className="is-light" src={lynxIcon} alt="" width={24} height={24} />
                              <img className="is-dark" src={lynxIconOnDark} alt="" width={24} height={24} />
                            </span>
                          </button>
                        </div>
                        <span className="audio-bar-divider" aria-hidden="true" />
                        <div className="audio-bar-edge">
                          <button type="button" className="audio-bar-control audio-bar-close" aria-label={lessonHasVideo && media === "video" ? "Dismiss video" : "Dismiss audio"} onClick={dismissPlayer}>
                            <X size={20} strokeWidth={1.5} absoluteStrokeWidth />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : playerLayout === "centered" ? (
                  <>
                    <div className="audio-bar-side is-left">
                      <div className="audio-bar-edge-tools">
                      <span className="player-menu-anchor">
                        <button type="button" className="audio-bar-control" aria-label="More audio options" aria-expanded={playerMenu} onClick={() => setPlayerMenu((open) => !open)}>
                          <EllipsisVertical size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                        {playerMenu ? (
                          <PlayerOptionsMenu {...audioMenuProps} />
                        ) : null}
                      </span>
                      {lessonHasVideo ? (
                        <button type="button" className={`audio-bar-control audio-bar-theater${theater ? " is-on" : ""}`} data-playback="theater" hidden={droppedPlayback.includes("theater")} aria-label={theater ? "Exit theater mode" : "Theater mode"} aria-pressed={theater} onClick={toggleTheater}>
                          {theater ? <Minimize size={20} strokeWidth={1.5} absoluteStrokeWidth /> : <Maximize size={20} strokeWidth={1.5} absoluteStrokeWidth />}
                        </button>
                      ) : null}
                      {lessonHasVideo && !theater && wide ? (
                        <button type="button" className="audio-bar-control" data-playback="layout" hidden={droppedPlayback.includes("layout")} aria-label={split ? "Landscape" : "Portrait"} onClick={() => chooseLayout(!split)}>
                          <Rows2 className={`audio-bar-layout-icon${split ? " is-landscape" : ""}`} size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                      </div>
                    <div className="audio-bar-beside">
                      {playerLayout === "centered" && wide && !inPlaylist ? (
                        <button type="button" className="audio-bar-control audio-bar-timer" data-playback="timer" hidden={droppedPlayback.includes("timer")} aria-label="Timer">
                          <Timer size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                      {playerLayout === "centered" && wide ? (
                        <button type="button" className="audio-bar-speed" data-playback="speed" hidden={droppedPlayback.includes("speed")} aria-label="Playback speed">1x</button>
                      ) : null}
                      {inPlaylist ? (
                        <button type="button" className="audio-bar-control audio-bar-lesson-skip" aria-label="Previous lesson" disabled={playlistLesson <= 1} onClick={() => setPlaylistLesson((lesson) => Math.max(1, lesson - 1))}>
                          <SkipBack size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                      <SkipControl direction="back" seconds={skipBack} onSeconds={setSkipBack} className="audio-bar-control audio-bar-back" />
                    </div>
                  </div>
                  <button type="button" className="audio-bar-pause" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlayback(!playing)}>
                    {playing ? <Pause size={24} strokeWidth={1.5} absoluteStrokeWidth /> : <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />}
                  </button>
                  <div className="audio-bar-side is-right">
                    <div className="audio-bar-beside">
                      <SkipControl direction="forward" seconds={skipForward} onSeconds={setSkipForward} className="audio-bar-control audio-bar-forward" />
                      {inPlaylist ? (
                        <button type="button" className="audio-bar-control audio-bar-lesson-skip" aria-label="Next lesson" disabled={playlistLesson >= 20} onClick={() => setPlaylistLesson((lesson) => Math.min(20, lesson + 1))}>
                          <SkipForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : playerLayout === "centered" && wide ? (
                        <button type="button" className={`audio-bar-control audio-bar-loop${loopAudio ? " is-on" : ""}`} data-playback="loop" hidden={droppedPlayback.includes("loop")} aria-label="Loop audio" aria-pressed={loopAudio} onClick={toggleLoopAudio}>
                          <Repeat2 size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                      {playerLayout === "centered" && wide && (!inPlaylist || mode === "page" || mode === "sentence") ? (
                        <button type="button" className={`audio-bar-control audio-bar-advance${autoAdvance ? " is-on" : ""}`} data-playback="advance" hidden={droppedPlayback.includes("advance")} aria-label="Auto-advance" aria-pressed={autoAdvance} onClick={toggleAutoAdvance}>
                          <StepForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : playerLayout === "centered" && wide && mode === "scroll" ? (
                        <button type="button" className={`audio-bar-control audio-bar-loop${loopAudio ? " is-on" : ""}`} data-playback="loop" hidden={droppedPlayback.includes("loop")} aria-label="Loop audio" aria-pressed={loopAudio} onClick={toggleLoopAudio}>
                          <Repeat2 size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                    </div>
                    <div className="audio-bar-edge-tools">
                      <div className="audio-bar-nav">
                        <div className={`audio-bar-reading${theater ? " is-hidden" : ""}`} inert={theater ? true : undefined}>
                          <div className="audio-bar-reading-clip">
                            <span className="mode-anchor">
                              <button type="button" className="audio-bar-mode" aria-label="Reading mode" aria-expanded={modeMenu} onClick={() => setModeMenu((open) => !open)}>
                                {modeIcon(mode, 24)}
                              </button>
                              {modeMenu ? <ModeMenu mode={mode} onChoose={chooseMode} /> : null}
                            </span>
                          </div>
                        </div>
                        {theater ? null : (
                          <span className="vocab-split audio-bar-vocab">
                            <button type="button" className="vocab-button" aria-label="Vocabulary" onClick={startDefaultReview}>
                              <span className="audio-bar-vocab-mark">
                                <img className="is-light" src={reviewIcon} alt="" width={24} height={24} />
                                <img className="is-dark" src={reviewIconOnDark} alt="" width={24} height={24} />
                              </span>
                            </button>
                          </span>
                        )}
                        <button type="button" className="audio-bar-lynx" aria-label={lynxOpen ? "Close Lynx" : "Ask Lynx AI"} aria-pressed={lynxOpen} onClick={toggleLynx}>
                          <span className="audio-bar-lynx-mark">
                            <img className="is-light" src={lynxIcon} alt="" width={24} height={24} />
                            <img className="is-dark" src={lynxIconOnDark} alt="" width={24} height={24} />
                          </span>
                        </button>
                      </div>
                      <span className="audio-bar-divider" aria-hidden="true" />
                      <div className="audio-bar-edge">
                        <button type="button" className="audio-bar-control audio-bar-close" aria-label={lessonHasVideo && media === "video" ? "Dismiss video" : "Dismiss audio"} onClick={dismissPlayer}>
                          <X size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      </div>
                    </div>
                    </div>
                  </>
                ) : (
                <>
                <div className="audio-bar-leading">
                  <div className="audio-bar-transport">
                    <button type="button" className="audio-bar-pause" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlayback(!playing)}>
                      {playing ? <Pause size={24} strokeWidth={1.5} absoluteStrokeWidth /> : <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />}
                    </button>
                    <SkipControl direction="back" seconds={skipBack} onSeconds={setSkipBack} className="audio-bar-control audio-bar-back" />
                    <SkipControl direction="forward" seconds={skipForward} onSeconds={setSkipForward} className="audio-bar-control audio-bar-forward" />
                  </div>
                  {inPlaylist ? (
                  <span className="audio-bar-time">
                    <button
                      type="button"
                      className="audio-bar-lesson-skip"
                      aria-label="Previous lesson"
                      disabled={playlistLesson <= 1}
                      onClick={() => setPlaylistLesson((lesson) => Math.max(1, lesson - 1))}
                    >
                      <SkipBack size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                    <span className="audio-bar-lesson-label" aria-label={`Lesson ${playlistLesson} of 20`}>
                      <FileText size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                      <span>{`${playlistLesson} of 20`}</span>
                    </span>
                    <button
                      type="button"
                      className="audio-bar-lesson-skip"
                      aria-label="Next lesson"
                      disabled={playlistLesson >= 20}
                      onClick={() => setPlaylistLesson((lesson) => Math.min(20, lesson + 1))}
                    >
                      <SkipForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  </span>
                  ) : null}
                </div>
                <div className="audio-bar-trailing">
                  <div className="audio-bar-playback">
                    <button type="button" className={`audio-bar-control audio-bar-loop${loopAudio ? " is-on" : ""}`} data-playback="loop" hidden={droppedPlayback.includes("loop")} aria-label="Loop audio" aria-pressed={loopAudio} onClick={toggleLoopAudio}>
                      <Repeat2 size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                    {mode === "page" || mode === "sentence" ? (
                      <button type="button" className={`audio-bar-control audio-bar-advance${autoAdvance ? " is-on" : ""}`} data-playback="advance" hidden={droppedPlayback.includes("advance")} aria-label="Auto-advance" aria-pressed={autoAdvance} onClick={toggleAutoAdvance}>
                        <StepForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                      </button>
                    ) : null}
                    <button type="button" className="audio-bar-speed" data-playback="speed" hidden={droppedPlayback.includes("speed")} aria-label="Playback speed">1x</button>
                    <button type="button" className="audio-bar-control audio-bar-timer" data-playback="timer" hidden={droppedPlayback.includes("timer")} aria-label="Timer">
                      <Timer size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  </div>
                  <div className="audio-bar-tools">
                    {lessonHasVideo && !theater && wide ? (
                      <button type="button" className="audio-bar-control" data-playback="layout" hidden={droppedPlayback.includes("layout")} aria-label={split ? "Landscape" : "Portrait"} onClick={() => chooseLayout(!split)}>
                        <Rows2 className={`audio-bar-layout-icon${split ? " is-landscape" : ""}`} size={20} strokeWidth={1.5} absoluteStrokeWidth />
                      </button>
                    ) : null}
                    {lessonHasVideo ? (
                      <button type="button" className={`audio-bar-control audio-bar-theater${theater ? " is-on" : ""}`} data-playback="theater" hidden={droppedPlayback.includes("theater")} aria-label={theater ? "Exit theater mode" : "Theater mode"} aria-pressed={theater} onClick={toggleTheater}>
                        {theater ? <Minimize size={20} strokeWidth={1.5} absoluteStrokeWidth /> : <Maximize size={20} strokeWidth={1.5} absoluteStrokeWidth />}
                      </button>
                    ) : null}
                    <span className="player-menu-anchor">
                      <button type="button" className="audio-bar-control" aria-label="More audio options" aria-expanded={playerMenu} onClick={() => setPlayerMenu((open) => !open)}>
                        <EllipsisVertical size={20} strokeWidth={1.5} absoluteStrokeWidth />
                      </button>
                      {playerMenu ? (
                        <PlayerOptionsMenu {...audioMenuProps} />
                      ) : null}
                    </span>
                  </div>
                  <span className="audio-bar-divider" aria-hidden="true" />
                  <div className="audio-bar-nav">
                    <div className={`audio-bar-reading${theater ? " is-hidden" : ""}`} inert={theater ? true : undefined}>
                      <div className="audio-bar-reading-clip">
                        <span className="mode-anchor">
                          <button type="button" className="audio-bar-mode" aria-label="Reading mode" aria-expanded={modeMenu} onClick={() => setModeMenu((open) => !open)}>
                            {modeIcon(mode, 24)}
                          </button>
                          {modeMenu ? <ModeMenu mode={mode} onChoose={chooseMode} /> : null}
                        </span>
                      </div>
                    </div>
                    {theater ? null : (
                      <span className="vocab-split audio-bar-vocab">
                        <button type="button" className="vocab-button" aria-label="Vocabulary" onClick={startDefaultReview}>
                          <span className="audio-bar-vocab-mark">
                            <img className="is-light" src={reviewIcon} alt="" width={24} height={24} />
                            <img className="is-dark" src={reviewIconOnDark} alt="" width={24} height={24} />
                          </span>
                        </button>
                      </span>
                    )}
                    <button type="button" className="audio-bar-lynx" aria-label={lynxOpen ? "Close Lynx" : "Ask Lynx AI"} aria-pressed={lynxOpen} onClick={toggleLynx}>
                      <span className="audio-bar-lynx-mark">
                        <img className="is-light" src={lynxIcon} alt="" width={24} height={24} />
                        <img className="is-dark" src={lynxIconOnDark} alt="" width={24} height={24} />
                      </span>
                    </button>
                  </div>
                  <span className="audio-bar-divider" aria-hidden="true" />
                  <div className="audio-bar-edge">
                    <button type="button" className="audio-bar-control audio-bar-close" aria-label={lessonHasVideo && media === "video" ? "Dismiss video" : "Dismiss audio"} onClick={dismissPlayer}>
                      <X size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  </div>
                </div>
                </>
                )}
              </div>
              <div className="audio-bar-phone">
                <div className="audio-bar-transport">
                  <SkipControl direction="back" seconds={skipBack} onSeconds={setSkipBack} className="audio-bar-control audio-bar-back" />
                  <button type="button" className="audio-bar-pause" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlayback(!playing)}>
                    {playing ? <Pause size={24} strokeWidth={1.5} absoluteStrokeWidth /> : <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />}
                  </button>
                  <SkipControl direction="forward" seconds={skipForward} onSeconds={setSkipForward} className="audio-bar-control audio-bar-forward" />
                </div>
                <div className="audio-bar-secondary">
                  <div className="audio-bar-actions">
                    {lessonHasVideo ? (
                      <button type="button" className={`audio-bar-control audio-bar-theater${theater ? " is-on" : ""}`} aria-label={theater ? "Exit theater mode" : "Theater mode"} aria-pressed={theater} onClick={toggleTheater}>
                        {theater ? <Minimize size={20} strokeWidth={1.5} absoluteStrokeWidth /> : <Maximize size={20} strokeWidth={1.5} absoluteStrokeWidth />}
                      </button>
                    ) : null}
                    <div className="audio-bar-actions-core">
                      <button type="button" className="audio-bar-speed" aria-label="Playback speed">1x</button>
                      <button type="button" className="audio-bar-control audio-bar-timer" aria-label="Timer">
                        <Timer size={20} strokeWidth={1.5} absoluteStrokeWidth />
                      </button>
                      <button type="button" className={`audio-bar-control audio-bar-loop${loopAudio ? " is-on" : ""}`} aria-label="Loop audio" aria-pressed={loopAudio} onClick={toggleLoopAudio}>
                        <Repeat2 size={20} strokeWidth={1.5} absoluteStrokeWidth />
                      </button>
                      {mode === "page" || mode === "sentence" ? (
                        <button type="button" className={`audio-bar-control audio-bar-advance${autoAdvance ? " is-on" : ""}`} aria-label="Auto-advance" aria-pressed={autoAdvance} onClick={toggleAutoAdvance}>
                          <StepForward size={20} strokeWidth={1.5} absoluteStrokeWidth />
                        </button>
                      ) : null}
                    </div>
                    <span className="player-menu-anchor">
                      <button type="button" className="audio-bar-control" aria-label="More audio options" aria-expanded={playerMenu} onClick={() => setPlayerMenu((open) => !open)}>
                        <EllipsisVertical size={20} strokeWidth={1.5} absoluteStrokeWidth />
                      </button>
                      {playerMenu ? (
                        <PlayerOptionsMenu {...audioMenuProps} />
                      ) : null}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : mobile && playerShown ? (
            <div
              className="audio-player"
              role="group"
              aria-label="Lesson audio"
              onClick={(event) => {
                if (event.target.closest("button, .player-menu, .mode-menu, .vocab-menu, .skip-menu")) return;
                openPlayer();
              }}
            >
              <PlayerDragHandle label="Close player" onDragUp={openPlayer} onDragDown={dismissPlayer} />
              <div className="audio-player-main">
                <div className="audio-player-leading">
                  <button type="button" className="audio-player-pause" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlayback(!playing)}>
                    {playing ? <Pause size={24} strokeWidth={1.5} absoluteStrokeWidth /> : <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />}
                  </button>
                  <SkipControl direction="back" seconds={skipBack} onSeconds={setSkipBack} className="audio-player-icon audio-player-back" />
                </div>
                <div className="audio-player-tools">
                  <span className="mode-anchor audio-player-mode">
                    <button type="button" className="audio-bar-mode" aria-label="Reading mode" aria-expanded={modeMenu} onClick={() => setModeMenu((open) => !open)}>
                      {modeIcon(mode, 20)}
                    </button>
                    {modeMenu ? <ModeMenu mode={mode} onChoose={chooseMode} /> : null}
                  </span>
                  <span className="vocab-split audio-player-vocab">
                    <button type="button" className="vocab-button" aria-label="Vocabulary" onClick={startDefaultReview}>
                      <img src={reviewIcon} alt="" width={20} height={20} />
                    </button>
                  </span>
                  <button type="button" className="audio-player-icon audio-player-lynx" aria-label={lynxOpen ? "Close Lynx" : "Ask Lynx AI"} aria-pressed={lynxOpen} onClick={toggleLynx}>
                    <img src={lynxIcon} alt="" width={20} height={20} />
                  </button>
                  <span className="player-menu-anchor">
                    <button type="button" className="audio-player-icon" aria-label="More audio options" aria-expanded={playerMenu} onClick={() => setPlayerMenu((open) => !open)}>
                      <EllipsisVertical size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                    {playerMenu ? (
                      <PlayerOptionsMenu {...audioMenuProps} />
                    ) : null}
                  </span>
                </div>
              </div>
              <div className="audio-player-progress" aria-hidden="true">
                <span />
              </div>
            </div>
          ) : lessonType === "both" ? (
            <span className="play-split">
              <button type="button" className="play-button" aria-label={media === "audio" ? "Play audio" : "Play video"} onClick={() => startPlayback(media === "audio" ? "audio" : "video")}>
                {media === "audio"
                  ? <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />
                  : <Youtube size={24} strokeWidth={1.5} absoluteStrokeWidth />}
              </button>
              <span className="play-split-divider" aria-hidden="true" />
              <button
                type="button"
                className="play-split-chevron"
                aria-label="Playback options"
                aria-haspopup="menu"
                aria-expanded={playMenu}
                onClick={() => setPlayMenu((open) => !open)}
              >
                <ChevronDown size={20} strokeWidth={1.5} absoluteStrokeWidth />
              </button>
              {playMenu ? (
                <div className="play-split-menu" role="menu">
                  {media === "audio" ? (
                    <button type="button" role="menuitem" onClick={() => startPlayback("video")}>
                      <Youtube size={16} strokeWidth={1.5} absoluteStrokeWidth />
                      Play video
                    </button>
                  ) : (
                    <button type="button" role="menuitem" onClick={() => startPlayback("audio")}>
                      <Play size={16} strokeWidth={1.5} absoluteStrokeWidth />
                      Play audio
                    </button>
                  )}
                </div>
              ) : null}
            </span>
          ) : (
            <button type="button" className="play-button" aria-label="Play" onClick={() => startPlayback(lessonHasVideo ? "video" : "audio")}>
              {lessonHasVideo
                ? <Youtube size={24} strokeWidth={1.5} absoluteStrokeWidth />
                : <Play size={24} strokeWidth={1.5} absoluteStrokeWidth />}
            </button>
          )}

          {playerOpen ? null : (
          <>
          <div className="floating-nav">
            <span className="mode-anchor">
              <button type="button" className="mode-selector" aria-expanded={modeMenu} onClick={() => setModeMenu((open) => !open)}>
                {modeIcon(mode)}
                <span>{MODES.find((item) => item.id === mode)?.label}</span>
                <ChevronsUpDown size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              </button>
              {modeMenu ? <ModeMenu mode={mode} onChoose={chooseMode} /> : null}
            </span>
            <span className="nav-divider" aria-hidden="true" />
            <button type="button" className="vocab-button" aria-label="Review" onClick={startDefaultReview}>
              <img src={reviewIcon} alt="" width={24} height={24} />
            </button>
          </div>

          <form className="lynx-control" onSubmit={(event) => event.preventDefault()} onClick={toggleLynx}>
            <input type="text" placeholder="Ask Lynx AI ..." aria-label="Ask Lynx AI" readOnly />
            <button type="button" className="lynx-button" aria-label={lynxOpen ? "Close Lynx" : "Ask Lynx AI"} aria-pressed={lynxOpen}>
              <img src={lynxIcon} alt="" width={24} height={24} />
            </button>
          </form>
          </>
          )}
        </footer>
        </div>
        {(wide || sideColumn) ? (
          <div className={`side-panel-slot${panelOpen && panelIn ? " is-open" : ""}${wide ? "" : " is-static"}${panelArrive ? " is-arriving" : ""}${panelTabs ? " is-tabbed" : ""}`} aria-hidden={panelOpen && panelIn ? undefined : true}>
            {panelHeld || sideColumn ? (
          <aside className={`side-panel${panelTabs ? " is-tabbed" : ""}`}>
            {panelTabs ? (
              <>
                <SidePanelTabs tab={panelTab} onSelect={selectPanelTab} />
                <div className={`side-panel-tab${panelTab === "term" ? "" : " is-hidden"}`} role="tabpanel" id="side-panel-panel-term" aria-labelledby="side-panel-tab-term">
                  {activeToken ? (
                    <WidgetLarge
                      term={largeTerm}
                      meanings={largeMeanings}
                      suggestions={largeSuggestions}
                      glossary={largeGlossary}
                      isNew={activeIsNew}
                      sentence={sentence.text}
                      sentenceTranslation={sentence.translation}
                      sentenceWords={largeSentenceWords}
                      pastEncounters={largePastEncounters}
                      status={activeStatus}
                      selectStatus={selectStatus}
                      onStatus={handleStatusChange}
                      onChooseMeaning={chooseMeaning}
                      onUpdateMeanings={updateMeanings}
                      onClose={() => setActive(null)}
                      docked
                    />
                  ) : (
                    <p className="side-panel-empty">Select a word in the lesson.</p>
                  )}
                </div>
                <div className={`side-panel-tab${panelTab === "review" ? "" : " is-hidden"}`} role="tabpanel" id="side-panel-panel-review" aria-labelledby="side-panel-tab-review">
                  <div className="review-dock-host" ref={setReviewDockHost}>
                    {reviewOverlay ? <div className="review-dock-placeholder" aria-hidden="true" /> : null}
                    {reviewDocked ? null : <p className="side-panel-empty">Open a review from the lesson.</p>}
                  </div>
                </div>
                <div className={`side-panel-tab${panelTab === "lynx" ? "" : " is-hidden"}`} role="tabpanel" id="side-panel-panel-lynx" aria-labelledby="side-panel-tab-lynx">
                  <div className="review-dock-host" ref={setLynxDockHost}>
                    {lynxOverlay ? <div className="review-dock-placeholder" aria-hidden="true" /> : null}
                    {lynxInPanel ? null : <p className="side-panel-empty">Ask Lynx from the lesson.</p>}
                  </div>
                </div>
              </>
            ) : (
              <>
                {reviewDocked && !mobile ? (
                  <div className="review-dock-host" ref={setReviewDockHost}>
                    {reviewOverlay ? <div className="review-dock-placeholder" aria-hidden="true" /> : null}
                  </div>
                ) : null}
                {(lynxInPanel && !mobile && !reviewDocked) || cover?.layer === "lynx" ? (
                  <div className={`side-panel-cover${cover?.layer === "lynx" ? ` is-${cover.phase}` : ""}`}>
                    <div className="review-dock-host" ref={setLynxDockHost}>
                      {lynxOverlay ? <div className="review-dock-placeholder" aria-hidden="true" /> : null}
                    </div>
                  </div>
                ) : null}
                {activeToken && (wordOverLynx || (sidePanel && (!reviewDocked || cover?.layer === "word" || reviewEdit || wordOverReview))) ? (
                  <div className={`side-panel-cover${cover?.layer === "word" ? ` is-${cover.phase}` : ""}`}>
                    <WidgetLarge
                      term={largeTerm}
                      meanings={largeMeanings}
                      suggestions={largeSuggestions}
                      glossary={largeGlossary}
                      isNew={activeIsNew}
                      sentence={sentence.text}
                      sentenceTranslation={sentence.translation}
                      sentenceWords={largeSentenceWords}
                      pastEncounters={largePastEncounters}
                      status={activeStatus}
                      selectStatus={selectStatus}
                      onStatus={handleStatusChange}
                      onChooseMeaning={chooseMeaning}
                      onUpdateMeanings={updateMeanings}
                      onClose={closeDockedWord}
                      onDismiss={closeDockedWord}
                      docked
                    />
                  </div>
                ) : null}
              </>
            )}
          </aside>
            ) : null}
          </div>
        ) : null}
        {lynxOpen && mobile ? createPortal(
          <div className="review-sheet lynx-sheet" role="dialog" aria-label="Lynx AI">
            <PlayerDragHandle label="Close Lynx" onDragDown={closeLynx} />
            <LynxChat onClose={closeLynx} sheet />
          </div>,
          document.body,
        ) : null}
        </div>
      </main>
      </div>


      {demoSettings ? (
        <DemoSettings
          lessonType={lessonType}
          onLessonType={chooseLessonType}
          panelTabs={panelTabs}
          onPanelTabs={choosePanelTabs}
          inPlaylist={inPlaylist}
          onPlaylist={setInPlaylist}
          playerLayout={playerLayout}
          onPlayerLayout={setPlayerLayout}
          onResetPassed={() => {
            passedRef.current = [];
            savePassed([]);
            setPassedKeys([]);
          }}
          onResetHint={() => {
            saveSwipeSeen(false);
            setSwipeSeen(false);
          }}
          onClose={() => setDemoSettings(false)}
        />
      ) : null}
      <ProgressPopover
        open={Boolean(progressPrompt)}
        terms={passedTerms}
        prefs={accumulatorPrefs}
        status={moveChoice || accumulatorPrefs.splitDefault}
        onApply={applyFromPopover}
        onSelect={rememberAccumulatorStatus}
        onContinue={() => continueProgress(progressPrompt)}
        onClose={() => setProgressPrompt(null)}
        onOpenList={() => {
          listEnding.current = false;
          morphAccumulator(() => setTermsList("progress"));
        }}
        covered={Boolean(termsList)}
        onOpenSettings={openAccumulatorSettings}
        onAskOnExit={setAskOnExit}
        settingsOpen={readerSettings}
        action={progressPrompt === "finish" || progressPrompt === "exit" ? progressPrompt : null}
      />
      <BlueTermsModal
        open={Boolean(termsList) && !active}
        terms={passedTerms}
        status={moveChoice || accumulatorPrefs.splitDefault}
        swipeSeen={swipeSeen}
        onSelect={rememberAccumulatorStatus}
        onStatus={(term, status) => {
          setListEdited(true);
          applyPassed([term.key], status);
        }}
        onLeave={() => continueProgress(progressPrompt)}
        edited={listEdited}
        onBulk={finishListed}
        onOpenTerm={(term) => openTerm(term.paragraphIndex, term.tokenIndex, null)}
        onPeekSeen={() => {
          saveSwipeSeen(true);
          setSwipeSeen(true);
        }}
        onClose={() => morphAccumulator(() => setTermsList(null))}
        action={progressPrompt === "finish" || progressPrompt === "exit" ? progressPrompt : null}
      />
      <AutoMoveSettings
        open={readerSettings}
        prefs={accumulatorPrefs}
        fullStatusBar={fullStatusBar}
        onFullStatusBar={setFullStatusBar}
        autoLingq={autoLingq}
        onAutoLingq={setAutoLingq}
        onAutoMove={(on) => {
          setAccumulatorPrefs((current) => {
            const next = { ...current, autoMove: on };
            savePrefs(next);
            return next;
          });
        }}
        onAskOnExit={setAskOnExit}
        onMoveTo={(status) => {
          setAccumulatorPrefs((current) => {
            const next = {
              ...current,
              moveTo: status,
              splitDefault: status === "Leave Blue" ? current.splitDefault : status,
            };
            savePrefs(next);
            return next;
          });
          if (status !== "Leave Blue") setMoveChoice(status);
        }}
        onClose={() => setReaderSettings(false)}
      />
      <OutcomeDialog
        open={exitHint}
        title="Left the lesson"
        onClose={() => setExitHint(false)}
      />
      <LessonComplete
        key={celebration ? "lesson-complete" : "lesson-complete-idle"}
        open={Boolean(celebration)}
        base={celebration?.base || 0}
        bonus={celebration?.bonus || 0}
        terms={celebration?.terms || 0}
        onRestart={() => window.location.reload()}
      />

      {reviewCard ? createPortal(
        <div
          className={`review-card-layer${theater ? " is-theater" : ""}${reviewInPanel ? " is-docked" : ""}${reviewInPanel && !reviewDockHost ? " is-moving" : ""}`}
          onClick={!reviewInPanel ? (event) => {
            if (event.target !== event.currentTarget || reviewFilterOpen || reviewCardMenu) return;
            if (active?.size === "large") return;
            closeReviewDialog();
          } : undefined}
        >
          <div
            className={`review-card${reviewListView ? " is-list" : ""}`}
            role="dialog"
            aria-modal={reviewInPanel ? "false" : "true"}
            aria-labelledby={reviewListView ? undefined : "review-card-title"}
            aria-label={reviewListView ? "Vocabulary" : undefined}
          >
            <>
            <div className="review-card-header">
              <div className={`review-card-header-bar${mobile && !reviewInPanel ? " is-compact" : ""}`}>
                <div className="review-card-header-start">
                  {!reviewInPanel && mobile ? (
                    <button type="button" className="widget-large-icon-button review-card-close" aria-label="Close review" onClick={closeReviewDialog}>
                      <X size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  ) : null}
                  {!reviewInPanel && !mobile ? (
                    <div className="review-card-title">
                      <img src={reviewIcon} alt="" width={20} height={20} />
                      <p>Review</p>
                    </div>
                  ) : null}
                  <ReviewToggle
                    listView={reviewListView}
                    iconSize={20}
                    onList={() => { setReviewCardMenu(false); setReviewFilterOpen(false); setReviewListView(true); }}
                    onReview={() => { setReviewCardMenu(false); setReviewFilterOpen(false); setReviewListView(false); }}
                  />
                </div>
                <div className="review-card-tools">
                  {reviewInPanel && wide ? (
                    <button
                      type="button"
                      className="widget-large-icon-button"
                      aria-label="Expand review"
                      onClick={expandReview}
                    >
                      <Maximize2 size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  ) : null}
                  <span className="review-card-options">
                    <button type="button" className={reviewInPanel || mobile ? "widget-large-icon-button" : "icon-button"} aria-label="Review options" aria-haspopup="menu" aria-expanded={reviewCardMenu} onClick={() => { setReviewFilterOpen(false); setReviewCardMenu((open) => !open); }}>
                      <EllipsisVertical size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                    {reviewCardMenu ? <ReviewActionsMenu onChoose={chooseReviewAction} /> : null}
                  </span>
                  {!reviewInPanel && !mobile ? (
                    <button type="button" className="icon-button review-card-close" aria-label="Close review" onClick={closeReviewDialog}>
                      <X size={20} strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
            <div className="review-card-stage">
              {reviewListView ? (
                <ReviewPanel
                  terms={reviewTerms}
                  filters={reviewFilters}
                  onStatus={changeReviewStatus}
                  onClose={closeReview}
                  embedded
                  compact={false}
                  onFilter={() => {
                    setReviewCardMenu(false);
                    setReviewFilterOpen((open) => !open);
                  }}
                  filterAnchorRef={reviewFilterButtonRef}
                  scopeLabel={reviewCard === "sentence" ? "Sentence" : reviewCard === "lesson" ? "Lesson" : "Page"}
                  filterExtra={extraFilterCount(reviewFilters)}
                  filterCompact={false}
                  filterOpen={reviewFilterOpen}
                  onOpenTerm={panelTabs ? null : openListedTerm}
                />
              ) : null}
              <ReviewSession
                key={`${reviewCard}:${reviewScopeKey ?? "lesson"}:${reviewFilters.terms}:${reviewFilters.srsDue}:${reviewFilters.statuses.join(",")}`}
                kind={reviewCard}
                title={REVIEW_CARDS[reviewCard]}
                words={reviewWords}
                hidden={reviewListView}
                compact={false}
                onClose={closeReview}
                onEdit={editReviewedTerm}
                onFilter={() => {
                  setReviewCardMenu(false);
                  setReviewFilterOpen((open) => !open);
                }}
                filterAnchorRef={reviewListView ? null : reviewFilterButtonRef}
                scopeLabel={reviewCard === "sentence" ? "Sentence" : reviewCard === "lesson" ? "Lesson" : "Page"}
                filterExtra={extraFilterCount(withoutActivityLocked(reviewFilters), withoutActivityLocked(defaultFilters()))}
                filterCompact={mobile || reviewInPanel}
                filterOpen={reviewFilterOpen}
              />
            </div>
            {!mobile && reviewFilterOpen ? (
              <ReviewFilterPopover anchorRef={reviewFilterButtonRef}>
                <ReviewFilter
                  initial={{
                    ...cloneFilters(reviewFilters),
                    context: reviewCard === "sentence" || reviewCard === "lesson" ? reviewCard : "page",
                  }}
                  onApply={applyReviewFilters}
                  lockedStatuses={reviewListView ? [] : ["Blue", "Ignored"]}
                />
              </ReviewFilterPopover>
            ) : null}
            </>
          </div>
        </div>,
        reviewPortalNode,
      ) : null}
      {!mobile && (lynxOpen || (panelTabs && panelVisible)) ? createPortal(
        <div
          className={`review-card-layer lynx-layer${lynxInPanel && !lynxOverlay ? " is-docked" : ""}`}
          onClick={lynxOverlay ? (event) => {
            if (event.target === event.currentTarget) closeLynxDialog();
          } : undefined}
        >
          <div className="review-card" role="dialog" aria-modal={lynxOverlay ? "true" : "false"} aria-label="Lynx AI">
            <LynxChat
              onClose={lynxOverlay ? closeLynxDialog : closeLynx}
              lesson={LESSON_IDENTITY}
              replaceTitle={panelTabs && !lynxOverlay}
              onExpand={!lynxOverlay && wide ? expandLynx : null}
              closable={!panelTabs || lynxOverlay}
            />
          </div>
        </div>,
        lynxPortalNode,
      ) : null}
      {mobile && reviewCard && reviewFilterOpen ? (
        <ReviewFilterSheet
          tall={filterSheetTall}
          onExpand={() => setFilterSheetTall(true)}
          onCollapse={() => setFilterSheetTall(false)}
          onClose={() => setReviewFilterOpen(false)}
        >
          <ReviewFilter
            initial={{
              ...cloneFilters(reviewFilters),
              context: reviewCard === "sentence" || reviewCard === "lesson" ? reviewCard : "page",
            }}
            onApply={applyReviewFilters}
            lockedStatuses={reviewListView ? [] : ["Blue", "Ignored"]}
          />
        </ReviewFilterSheet>
      ) : null}
    </div>
  );
}
