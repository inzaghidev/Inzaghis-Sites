<?php
	$page_title = "Inzaghi's Dev";

  include_once __DIR__ . '/../includes/config.php';
  include('../layouts/header.php');
  include('../components/navbar/navbar.php');
?>
    <div class="container-top"></div>
    <section class="inzaghis-group-pages inzaghisdev-slider">
      <div class="page-wrapper inzagroup-pages">
        <h1 class="my-4 page-title">🧑‍💻 Inzaghi's Dev</h1>
        <div
          class="bg-white shadow-xl rounded-lg p-6 ring-1 ring-purple-400 p-6"
        >
          <style>
            .github-repos-frame { background: #fff; }
            .github-repos-list { max-height: 34rem; overflow-y: auto; }
            .github-repo-card { border: 1px solid #e2e8f0; border-radius: .5rem; padding: 1rem; transition: border-color .2s ease, box-shadow .2s ease; }
            .github-repo-card:hover { border-color: #a78bfa; box-shadow: 0 4px 12px rgba(76, 29, 149, .08); }
            .github-repo-card > a { color: #6b21a8; font-size: 1rem; font-weight: 600; overflow-wrap: anywhere; text-decoration: none; }
            .github-repo-card > a:hover { text-decoration: underline; }
            .github-repo-card p { color: #475569; font-size: .875rem; line-height: 1.5; margin: .5rem 0 0; }
            .github-repo-card p + p { color: #64748b; display: flex; flex-wrap: wrap; font-size: .75rem; gap: .25rem .75rem; margin-top: .75rem; }
            .github-repos-search { max-width: 24rem; }
          </style>
          <section class="github-repos-embed text-slate-800" aria-labelledby="github-repos-title">
            <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p class="mb-2 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-800">GitHub Repository</p>
                <h2 id="github-repos-title" class="text-2xl font-bold text-slate-800 sm:text-3xl">Inzaghi's Dev (By Inzaghi Posuma)</h2>
                <p class="mt-2 text-sm text-slate-600">Inzaghi's Dev merupakan kumpulan Proyek TI untuk menyimpan Kode Program seperti Website, Aplikasi Sederhana, Program-program Dasar, hingga API.</p>
              </div>
              <a class="inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white transition hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                href="https://github.com/inzaghidev" target="_blank" rel="noopener noreferrer">Click here</a>
            </div>
            <div class="github-repos-frame overflow-hidden rounded-xl border border-slate-200 shadow-sm">
              <div class="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-3">
                <span class="h-3 w-3 rounded-full bg-red-400" aria-hidden="true"></span>
                <span class="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true"></span>
                <span class="h-3 w-3 rounded-full bg-green-400" aria-hidden="true"></span>
                <span class="ml-3 truncate rounded-md bg-white px-3 py-1 text-xs text-slate-600">github.com/inzaghidev</span>
              </div>
              <div class="p-4 sm:p-6">
                <div class="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 class="text-xl font-bold text-slate-900">inzaghidev <span class="ml-1 rounded-full border border-slate-300 px-2 py-0.5 text-xs font-medium text-slate-600">Public</span></h3>
                    <p id="github-repos-count" class="mt-1 text-sm text-slate-600">Loading repositories...</p>
                  </div>
                  <label class="github-repos-search block w-full sm:w-80">
                    <span class="sr-only">Search repositories</span>
                    <input id="github-repos-search" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200" type="search" placeholder="Search repositories..." autocomplete="off">
                  </label>
                </div>
                <div id="github-repos-status" class="mb-4 text-sm text-slate-600" role="status" aria-live="polite">Connecting to GitHub...</div>
                <div id="github-repos-list" class="github-repos-list grid grid-cols-1 gap-3 pr-1 md:grid-cols-2"></div>
              </div>
            </div>
          </section>
          <script>
            (function () {
              const embed = document.currentScript.previousElementSibling;
              const list = embed.querySelector("#github-repos-list");
              const status = embed.querySelector("#github-repos-status");
              const count = embed.querySelector("#github-repos-count");
              const search = embed.querySelector("#github-repos-search");
              let repositories = [];

              function renderRepositories() {
                const query = search.value.trim().toLowerCase();
                const visible = repositories.filter(function (repo) {
                  return (repo.name + " " + (repo.description || "") + " " + (repo.language || "")).toLowerCase().includes(query);
                });
                list.replaceChildren();
                visible.forEach(function (repo) {
                  const card = document.createElement("article");
                  card.className = "github-repo-card rounded-lg border border-slate-200 p-4";
                  const title = document.createElement("a");
                  title.className = "break-all text-base font-semibold text-purple-800 hover:underline";
                  title.href = repo.html_url;
                  title.target = "_blank";
                  title.rel = "noopener noreferrer";
                  title.textContent = repo.name;
                  const description = document.createElement("p");
                  description.className = "mt-2 min-h-10 text-sm leading-6 text-slate-600";
                  description.textContent = repo.description || "No description provided.";
                  const metadata = document.createElement("p");
                  metadata.className = "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500";
                  metadata.textContent = (repo.language || "Language not specified") + "  |  ★ " + repo.stargazers_count + "  |  Created at: " + new Date(repo.created_at).toLocaleDateString() + "  |  Updated on: " + new Date(repo.updated_at).toLocaleDateString() + "  |  Latest push: " + new Date(repo.pushed_at).toLocaleDateString();
                  card.append(title, description, metadata);
                  list.appendChild(card);
                });
                status.textContent = visible.length + " of " + repositories.length + " public repositories";
                if (visible.length === 0) {
                  status.textContent = query ? "No repositories match your search." : "No public repositories are available yet.";
                }
              }

              search.addEventListener("input", renderRepositories);
              fetch("https://api.github.com/users/inzaghidev/repos?type=owner&sort=updated&per_page=100", {
                headers: { Accept: "application/vnd.github+json" }
              }).then(function (response) {
                if (!response.ok) {
                  if (response.status === 403 && response.headers.get("X-RateLimit-Remaining") === "0") {
                    throw new Error("rate-limit");
                  }
                  throw new Error("GitHub API returned HTTP " + response.status);
                }
                return response.json();
              }).then(function (data) {
                if (!Array.isArray(data)) {
                  throw new Error("Unexpected GitHub API response.");
                }
                repositories = data.filter(function (repo) {
                  if (!repo || typeof repo.name !== "string" || typeof repo.html_url !== "string") {
                    return false;
                  }
                  const url = new URL(repo.html_url);
                  return url.protocol === "https:" && url.hostname === "github.com";
                });
                count.textContent = repositories.length + " public repositories";
                renderRepositories();
              }).catch(function (error) {
                count.textContent = "Public repositories could not be loaded";
                status.textContent = error.message === "rate-limit"
                  ? "GitHub's API rate limit has been reached. Please try again later or use the GitHub profile link above."
                  : "Could not load repositories. Please try again later or use the GitHub profile link above.";
              });
            })();
          </script>
        </div>
      </div>
    </section>
<?php
	include('../components/footsite/footsite.php');
  include('../layouts/footer.php');
?>