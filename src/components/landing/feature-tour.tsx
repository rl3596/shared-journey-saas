import type { ReactNode } from "react";
import { Check } from "lucide-react";
import DemoFrame from "./demo-frame";
import DemoSpaces from "./demo-spaces";
import DemoSchedule from "./demo-schedule";
import DemoNotes from "./demo-notes";
import DemoJourney from "./demo-journey";
import DemoGallery from "./demo-gallery";

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  frame: string;
  interactive?: boolean;
  demo: ReactNode;
};

const FEATURES: Feature[] = [
  {
    id: "spaces",
    eyebrow: "Spaces",
    title: "A private Space for each of your people",
    body: "One account, as many Spaces as you need — your partner, your family, the friends you travel with. Switching Spaces swaps everything: timeline, photos, plans and notes.",
    points: [
      "A red dot shows which Space has something new",
      "Friend requests and invitations arrive instantly",
    ],
    frame: "remember · spaces",
    demo: <DemoSpaces />,
  },
  {
    id: "schedule",
    eyebrow: "Schedule",
    title: "Plans that make sense in two time zones",
    body: "Add an event for yourself, or make it joint. Each event keeps the time zone it was written in, and everyone sees it in their own.",
    points: ["List and calendar views", "Past plans stay one tap away"],
    frame: "remember · schedule",
    demo: <DemoSchedule />,
  },
  {
    id: "notes",
    eyebrow: "Space Notes",
    title: "Notes that arrive while you’re looking",
    body: "A floating board of sticky notes for every Space, updated live. A new note glows until you’ve seen it — no refreshing.",
    points: [
      "Unread notes light up the board’s button",
      "New notes in another Space show on the switcher",
    ],
    frame: "remember · space notes",
    demo: <DemoNotes />,
  },
  {
    id: "journey",
    eyebrow: "Our Journey",
    title: "Every milestone, told from both sides",
    body: "Mark the moments that shaped you. Each person adds their own account, so a memory keeps every perspective side by side.",
    points: [
      "One voice per person, per milestone",
      "Only you can edit what you wrote",
    ],
    frame: "remember · our journey",
    interactive: false,
    demo: <DemoJourney />,
  },
  {
    id: "gallery",
    eyebrow: "Gallery",
    title: "Your albums, on a map of where you’ve been",
    body: "Every album keeps its date and place. Browse the covers, or switch to the map and retrace your steps.",
    points: [
      "iPhone photos (HEIC) just work",
      "Large photos are resized before they upload",
    ],
    frame: "remember · gallery",
    demo: <DemoGallery />,
  },
];

export default function FeatureTour() {
  return (
    <section id="tour" className="scroll-mt-16 border-t border-zinc-200 py-20 sm:py-28 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-rose-500">
            What&apos;s inside
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Everything you share, in one quiet place
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Each preview below is a working sample of the app — click around.
          </p>
        </div>

        <div className="mt-16 space-y-24 sm:space-y-32">
          {FEATURES.map((f, i) => (
            <article
              key={f.id}
              id={f.id}
              className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
                  {f.eyebrow}
                </p>
                <h3 className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{f.body}</p>
                <ul className="mt-5 space-y-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                      <Check className="mt-0.5 size-4 shrink-0 text-rose-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <DemoFrame title={f.frame} interactive={f.interactive ?? true}>
                {f.demo}
              </DemoFrame>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
