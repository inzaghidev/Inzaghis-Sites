<?php
	$page_title = "Inzaghi's Dev";

  include_once __DIR__ . '/../includes/config.php';
  include('../layouts/header.php');
  include('../components/navbar/navbar.php');
?>
    <div class="container-top"></div>
    <section class="inzaghis-group-pages inzaghisdev-slider">
      <div class="page-container inzagroup-pages">
        <h1 class="my-4 page-title">🧑‍💻 Inzaghi's Dev</h1>
        <div class="page-wrapper">
          <div
            class="card bg-white shadow rounded-lg"
            style="background-color: #fff0f0"
          >
            <div class="page-description">
              <style>
                .github-repos-frame { background: #fff; }
                .github-repos-list { max-height: 34rem; overflow-y: auto; }
                .github-repo-card { transition: border-color .2s ease, box-shadow .2s ease; }
                .github-repo-card:hover { border-color: #6f42c1; box-shadow: 0 4px 12px rgba(76, 29, 149, .08); }
                .github-repos-search { max-width: 24rem; }
              </style>
              <section class="github-repos-embed" aria-labelledby="github-repos-title">
                <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
                  <div class="mb-3 mb-md-0">
                    <span class="badge badge-primary mb-2">GitHub Repository</span>
                    <h2 id="github-repos-title" class="h2 font-weight-bold">Inzaghi's Dev (By Inzaghi Posuma)</h2>
                    <p class="text-muted mb-0">Inzaghi's Dev merupakan kumpulan Proyek TI untuk menyimpan Kode Program seperti Website, Aplikasi Sederhana, Program-program Dasar, hingga API.</p>
                  </div>
                  <a class="group-button btn btn-dark flex-shrink-0" href="https://github.com/inzaghidev" target="_blank" rel="noopener noreferrer">Click here</a>
                </div>
                <div class="github-repos-frame border rounded shadow-sm overflow-hidden">
                  <div class="d-flex align-items-center bg-light border-bottom px-3 py-2">
                    <span class="text-danger mr-2" aria-hidden="true">●</span>
                    <span class="text-warning mr-2" aria-hidden="true">●</span>
                    <span class="text-success mr-3" aria-hidden="true">●</span>
                    <span class="small text-muted bg-white border rounded px-2 py-1">github.com/inzaghidev</span>
                  </div>
                  <div class="p-3 p-md-4">
                    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center border-bottom pb-3 mb-3">
                      <div class="mb-3 mb-md-0">
                        <h3 class="h4 font-weight-bold mb-1">inzaghidev <span class="badge badge-light border text-secondary">Public</span></h3>
                        <p id="github-repos-count" class="small text-muted mb-0">Loading repositories...</p>
                      </div>
                      <label class="github-repos-search w-100 mb-0">
                        <span class="sr-only">Search repositories</span>
                        <input id="github-repos-search" class="form-control" type="search" placeholder="Search repositories..." autocomplete="off">
                      </label>
                    </div>
                    <div id="github-repos-status" class="small text-muted mb-3" role="status" aria-live="polite">Connecting to GitHub...</div>
                    <div id="github-repos-list" class="github-repos-list row"></div>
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
                      const column = document.createElement("div");
                      column.className = "col-12 col-lg-6 mb-3";
                      const card = document.createElement("article");
                      card.className = "github-repo-card card h-100 p-3";
                      const title = document.createElement("a");
                      title.className = "font-weight-bold text-primary text-break";
                      title.href = repo.html_url;
                      title.target = "_blank";
                      title.rel = "noopener noreferrer";
                      title.textContent = repo.name;
                      const description = document.createElement("p");
                      description.className = "small text-muted mt-2 mb-0";
                      description.textContent = repo.description || "No description provided.";
                      const metadata = document.createElement("p");
                      metadata.className = "small text-secondary mt-3 mb-0";
                      metadata.textContent = (repo.language || "Language not specified") + "  |  ★ " + repo.stargazers_count + "  |  Created at: " + new Date(repo.created_at).toLocaleDateString() + "  |  Updated on: " + new Date(repo.updated_at).toLocaleDateString() + "  |  Latest push: " + new Date(repo.pushed_at).toLocaleDateString();
                      card.append(title, description, metadata);
                      column.appendChild(card);
                      list.appendChild(column);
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
        </div>
      </div>
    </section>
<?php
	include('../components/footsite/footsite.php');
  include('../layouts/footer.php');
?>