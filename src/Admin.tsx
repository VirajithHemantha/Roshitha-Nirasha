import { useEffect, useState } from "react";
import {
  BRIDE_NAME,
  GROOM_NAME,
  PREFIXES,
  type Prefix,
  buildDisplayName,
  buildInviteMessage,
  encodeGuestPath,
} from "./invite";

export default function AdminPage() {
  const [prefix, setPrefix] = useState<Prefix>("Mr.");
  const [guestName, setGuestName] = useState("");
  const [generated, setGenerated] = useState<{ displayName: string; link: string } | null>(null);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = `Invitation Links · ${GROOM_NAME} & ${BRIDE_NAME}`;
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = buildDisplayName(prefix, guestName);
    if (!displayName) {
      setError("Please enter the guest's name.");
      setGenerated(null);
      return;
    }
    setError("");
    setGenerated({ displayName, link: `${window.location.origin}/${encodeGuestPath(displayName)}` });
  };

  // Live preview: always visible, follows the inputs as you type.
  const liveName = buildDisplayName(prefix, guestName);
  const liveLink = liveName ? `${window.location.origin}/${encodeGuestPath(liveName)}` : "";
  const message = generated
    ? buildInviteMessage(generated.displayName, generated.link)
    : buildInviteMessage(liveName || "{Guest Name}", liveLink || "{Invitation link}");

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setToast(label);
  };

  const btn =
    "rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <main className="h-[100dvh] overflow-y-auto overflow-x-hidden smooth-mobile-scroll bg-gradient-to-br from-theme-50 via-white to-violet-50 px-4 py-10 font-sans text-stone-800">
      <div className="mx-auto max-w-2xl pb-16">
        <header className="mb-8 text-center">
          <p className="font-cinzel text-xs uppercase tracking-[0.4em] text-theme-500">Admin</p>
          <h1 className="font-playball text-5xl text-theme-800">
            {GROOM_NAME} & {BRIDE_NAME}
          </h1>
          <p className="mt-2 text-sm text-stone-500">Generate personalised invitation links and WhatsApp messages</p>
        </header>

        <form onSubmit={generate} className="space-y-5 rounded-3xl border border-theme-100 bg-white p-6 shadow-sm md:p-8">
          <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-500">Prefix</span>
              <select
                value={prefix}
                onChange={(e) => { setPrefix(e.target.value as Prefix); setGenerated(null); }}
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 outline-none focus:border-theme-400 focus:ring-2 focus:ring-theme-100"
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-500">Guest name</span>
              <input
                value={guestName}
                onChange={(e) => { setGuestName(e.target.value); setGenerated(null); }}
                placeholder="e.g. Sanjaya"
                className="w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-theme-400 focus:ring-2 focus:ring-theme-100"
              />
            </label>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex flex-wrap gap-3">
            <button type="submit" className={`${btn} bg-theme-600 text-white hover:bg-theme-700`}>
              Generate Link
            </button>
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && copy(generated.link, "Link copied!")}
              className={`${btn} border border-theme-200 bg-white text-theme-700 hover:bg-theme-50`}
            >
              Copy Link Only
            </button>
            <button
              type="button"
              disabled={!generated}
              onClick={() => copy(message, "Message copied!")}
              className={`${btn} border border-theme-200 bg-white text-theme-700 hover:bg-theme-50`}
            >
              Copy Full Message
            </button>
          </div>
        </form>

        <section className="mt-6 space-y-5 rounded-3xl border border-theme-100 bg-white p-6 shadow-sm md:p-8">
          {generated ? (
            <>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">Invitation link</p>
              <a
                href={generated.link}
                target="_blank"
                rel="noreferrer"
                className="block break-all rounded-xl bg-theme-50 px-4 py-3 font-mono text-sm text-theme-700 hover:underline"
              >
                {generated.link}
              </a>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">On the invitation</p>
              <p className="font-serif italic text-stone-600">
                We cordially invite <span className="font-semibold not-italic text-theme-700">{generated.displayName}</span> to
                celebrate our special day with us.
              </p>
            </div>
            </>
          ) : (
            <p className="rounded-xl bg-theme-50 px-4 py-3 text-sm text-theme-700">
              Preview updates as you type. Click <b>Generate Link</b> to enable copying.
            </p>
          )}
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">Message preview</p>
              <pre className="whitespace-pre-wrap rounded-xl bg-stone-50 px-4 py-3 font-sans text-sm leading-relaxed text-stone-700">
                {message}
              </pre>
            </div>
        </section>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-stone-900 px-5 py-2.5 text-sm text-white shadow-lg transition-all ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {toast || " "}
      </div>
    </main>
  );
}
