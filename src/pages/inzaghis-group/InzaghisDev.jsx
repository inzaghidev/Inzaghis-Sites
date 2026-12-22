import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";

export default function InzaghisDev() {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    const controller = new AbortController();

    async function loadRepositories() {
      try {
        const response = await fetch(
          "https://api.github.com/users/inzaghidev/repos?type=owner&sort=updated&per_page=100",
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          if (
            response.status === 403 &&
            response.headers.get("X-RateLimit-Remaining") === "0"
          ) {
            throw new Error("GitHub's API rate limit has been reached.");
          }
          throw new Error(`GitHub API returned HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Unexpected GitHub API response.");
        }

        setRepositories(
          data.filter((repo) => {
            if (
              !repo ||
              typeof repo.name !== "string" ||
              typeof repo.html_url !== "string"
            ) {
              return false;
            }

            try {
              const url = new URL(repo.html_url);
              return url.protocol === "https:" && url.hostname === "github.com";
            } catch {
              return false;
            }
          }),
        );
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRepositories();

    return () => controller.abort();
  }, []);

  const visibleRepositories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return repositories;

    return repositories.filter((repo) =>
      `${repo.name} ${repo.description || ""} ${repo.language || ""}`
        .toLowerCase()
        .includes(query),
    );
  }, [repositories, searchQuery]);

  return (
    <>
      <Helmet>
        <title>Inzaghi's Dev</title>
      </Helmet>
      <section className="inzaghis-group-pages inzaghisdev-slider">
        <div className="page-wrapper inzagroup-pages">
          <h1 className="my-4 page-title">🧑‍💻 Inzaghi's Dev</h1>
          <div className="rounded-lg bg-white p-6 shadow-xl ring-1 ring-purple-400">
            <section
              className="text-slate-800"
              aria-labelledby="github-repos-title"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-800">
                    GitHub Repository
                  </p>
                  <h2
                    id="github-repos-title"
                    className="text-2xl font-bold text-slate-800 sm:text-3xl"
                  >
                    Inzaghi's Dev (By Inzaghi Posuma)
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Inzaghi's Dev merupakan kumpulan Proyek TI untuk menyimpan
                    Kode Program seperti Website, Aplikasi Sederhana,
                    Program-program Dasar, hingga API.
                  </p>
                </div>
                <a
                  className="inzaghisdev-github-link shrink-0"
                  href="https://github.com/inzaghidev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Click here
                </a>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-3">
                  <span
                    className="h-3 w-3 rounded-full bg-red-400"
                    aria-hidden="true"
                  ></span>
                  <span
                    className="h-3 w-3 rounded-full bg-yellow-400"
                    aria-hidden="true"
                  ></span>
                  <span
                    className="h-3 w-3 rounded-full bg-green-400"
                    aria-hidden="true"
                  ></span>
                  <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-xs text-slate-600">
                    github.com/inzaghidev
                  </span>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        inzaghidev{" "}
                        <span className="ml-1 rounded-full border border-slate-300 px-2 py-0.5 text-xs font-medium text-slate-600">
                          Public
                        </span>
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {loading
                          ? "Loading repositories..."
                          : error
                            ? "Public repositories could not be loaded"
                            : `${repositories.length} public repositories`}
                      </p>
                    </div>
                    <label className="block w-full sm:w-80">
                      <span className="sr-only">Search repositories</span>
                      <input
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                        type="search"
                        placeholder="Search repositories..."
                        autoComplete="off"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                      />
                    </label>
                  </div>

                  <div
                    className="mb-4 text-sm text-slate-600"
                    role="status"
                    aria-live="polite"
                  >
                    {loading
                      ? "Connecting to GitHub..."
                      : error
                        ? `${error} Please try again later or use the GitHub profile link above.`
                        : visibleRepositories.length === repositories.length
                          ? `${visibleRepositories.length} of ${repositories.length} public repositories`
                          : `${visibleRepositories.length} repositories match your search`}
                  </div>

                  <div className="grid max-h-[34rem] grid-cols-1 gap-3 overflow-y-auto pr-1 md:grid-cols-2">
                    {visibleRepositories.map((repo) => (
                      <article
                        key={repo.id || repo.html_url}
                        className="rounded-lg border border-slate-200 p-4 transition duration-200 hover:border-purple-400 hover:shadow-lg"
                      >
                        <a
                          className="break-all text-base font-semibold text-purple-800 hover:underline"
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {repo.name}
                        </a>
                        <p className="mt-2 min-h-10 text-sm leading-6 text-slate-600">
                          {repo.description || "No description provided."}
                        </p>
                        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                          <span>
                            {repo.language || "Language not specified"}
                          </span>
                          <span>★ {repo.stargazers_count || 0}</span>
                          <span>
                            Created at:{" "}
                            {repo.created_at
                              ? new Date(repo.created_at).toLocaleDateString()
                              : "Unknown"}
                          </span>
                          <span>
                            Updated on:{" "}
                            {repo.updated_at
                              ? new Date(repo.updated_at).toLocaleDateString()
                              : "Unknown"}
                          </span>
                          <span>
                            Latest push:{" "}
                            {repo.updated_at
                              ? new Date(repo.pushed_at).toLocaleDateString()
                              : "Unknown"}
                          </span>
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
