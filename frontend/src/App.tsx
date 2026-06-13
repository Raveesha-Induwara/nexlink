import { useState } from "react";
import { shortenUrl } from "./services/urlService";

interface Result {
  shortUrl: string;
  originalUrl: string;
}

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customId, setCustomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!originalUrl.trim()) {
      setError("Please enter a URL");
      return;
    }

    try {
      setLoading(true);
      const response = await shortenUrl({
        url: originalUrl,
        ...(customId && { custom_id: customId }),
      });

      setResult({
        shortUrl: response.short_url,
        originalUrl: response.original_url,
      });
      setOriginalUrl("");
      setCustomId("");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0a1020] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(45,212,191,0.36),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(244,114,182,0.32),transparent_26%),radial-gradient(circle_at_52%_88%,rgba(251,191,36,0.22),transparent_30%),linear-gradient(135deg,#111827_0%,#0f172a_45%,#172554_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-cyan-50 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.9)]" />
              Fast | Reliable | Simple
            </div>

            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="text-xl font-semibold uppercase text-cyan-100">
                  nexlink
                </span>
              </div>

              <h1 className="max-w-2xl text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
                Short links with a polished edge.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                Create clean, memorable URLs with an interface that feels quick,
                focused, and ready to share.
              </p>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl shadow-black/10 backdrop-blur-xl">
                <p className="text-2xl font-bold text-white">1</p>
                <p className="mt-1 text-xs font-medium uppercase text-cyan-100">
                  Page
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl shadow-black/10 backdrop-blur-xl">
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="mt-1 text-xs font-medium uppercase text-cyan-100">
                  Access
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-cyan-300/40 via-fuchsia-300/30 to-amber-200/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/15 p-5 shadow-2xl shadow-black/35 backdrop-blur-2xl sm:p-8">
              <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium uppercase text-cyan-100">
                    Link studio
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Create a short URL
                  </h2>
                </div>
                <div className="rounded-full border border-emerald-200/30 bg-emerald-300/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                  Online
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="url"
                    className="mb-2 block text-sm font-semibold text-slate-100"
                  >
                    Original URL
                  </label>
                  <input
                    id="url"
                    type="url"
                    value={originalUrl}
                    onChange={(e) => setOriginalUrl(e.target.value)}
                    placeholder="https://example.com/very/long/url"
                    className="h-[3.25rem] w-full rounded-2xl border border-white/15 bg-white/15 px-4 text-base text-white shadow-inner shadow-black/10 outline-none transition placeholder:text-slate-300/70 focus:border-cyan-200/70 focus:bg-white/20 focus:ring-4 focus:ring-cyan-300/20"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label
                      htmlFor="customId"
                      className="block text-sm font-semibold text-slate-100"
                    >
                      Custom short URL
                    </label>
                    <span className="text-xs font-medium text-slate-300">
                      Optional
                    </span>
                  </div>
                  <input
                    id="customId"
                    type="text"
                    value={customId}
                    onChange={(e) => setCustomId(e.target.value)}
                    placeholder="e.g., kk, aws-docs"
                    className="h-[3.25rem] w-full rounded-2xl border border-white/15 bg-white/15 px-4 text-base text-white shadow-inner shadow-black/10 outline-none transition placeholder:text-slate-300/70 focus:border-fuchsia-200/70 focus:bg-white/20 focus:ring-4 focus:ring-fuchsia-300/20"
                  />
                </div>

                {error && (
                  <div className="rounded-2xl border border-rose-200/35 bg-rose-500/15 px-4 py-3 text-sm font-medium text-rose-50 shadow-lg shadow-rose-950/20">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative h-[3.25rem] w-full overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-300 to-fuchsia-300 px-5 font-bold text-slate-950 shadow-xl shadow-cyan-950/25 transition hover:scale-[1.01] hover:shadow-cyan-700/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                >
                  <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/50 to-transparent transition duration-700 group-hover:translate-x-[100%]" />
                  <span className="relative">
                    {loading ? "Shortening..." : "Shorten URL"}
                  </span>
                </button>
              </form>

              {result && (
                <div className="mt-7 rounded-2xl border border-white/15 bg-slate-950/35 p-4 shadow-inner shadow-black/20">
                  <p className="mb-3 text-sm font-semibold text-cyan-100">
                    Your shortened URL
                  </p>
                  <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      value={result.shortUrl}
                      readOnly
                      className="min-w-0 flex-1 bg-transparent font-mono text-sm text-white outline-none"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-100"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-300">
                    Original:
                    <span className="ml-1 break-all text-slate-100">
                      {result.originalUrl}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
