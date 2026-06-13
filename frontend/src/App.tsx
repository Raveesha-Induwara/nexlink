import { useState } from "react";
import { shortenUrl } from "./services/urlService";
import logo from "./assets/logo.png";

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img src={logo} alt="Nexlink Logo" className="h-16" />
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            nexlink
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Create short, shareable URLs instantly
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="url"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Original URL
              </label>
              <input
                id="url"
                type="url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                placeholder="https://example.com/very/long/url"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="customId"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Custom Short URL{" "}
                <span className="text-gray-500 text-xs">(optional)</span>
              </label>
              <input
                id="customId"
                type="text"
                value={customId}
                onChange={(e) => setCustomId(e.target.value)}
                placeholder="e.g., kk, aws-docs"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 rounded-lg transition-colors"
            >
              {loading ? "Shortening..." : "Shorten URL"}
            </button>
          </form>

          {/* Result */}
          {result && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Your shortened URL:</p>
              <div className="flex items-center gap-2 bg-gray-50 p-4 rounded-lg">
                <input
                  type="text"
                  value={result.shortUrl}
                  readOnly
                  className="flex-1 bg-gray-50 border-0 focus:outline-none font-mono text-sm"
                />
                <button
                  onClick={copyToClipboard}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Original:{" "}
                <span className="text-gray-700">{result.originalUrl}</span>
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-gray-600 text-sm mt-6">
          Fast • Reliable • Simple
        </p>
      </div>
    </div>
  );
}

export default App;
