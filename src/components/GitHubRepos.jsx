import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, GitFork, RefreshCw, Star } from "lucide-react";

const REPOSITORY_LIMIT = 6;

export default function GitHubRepos({ username }) {
  const [repositories, setRepositories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  const loadRepositories = useCallback(async (signal) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${REPOSITORY_LIMIT}`,
        { headers: { Accept: "application/vnd.github+json" }, signal },
      );

      if (!response.ok) {
        throw new Error(`GitHub returned status ${response.status}.`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("GitHub returned an unexpected repository list.");
      }

      setRepositories(data);
      setStatus("success");
    } catch (error) {
      if (error.name === "AbortError") return;
      setErrorMessage(
        error instanceof Error ? error.message : "An unexpected error occurred.",
      );
      setStatus("error");
    }
  }, [username]);

  useEffect(() => {
    const controller = new AbortController();
    loadRepositories(controller.signal);
    return () => controller.abort();
  }, [loadRepositories]);

  return (
    <div className="repository-area" aria-live="polite">
      {status === "loading" && (
        <p className="repository-message">Loading public repositories…</p>
      )}
      {status === "error" && (
        <div className="repository-error">
          <p>Repositories couldn’t be loaded. {errorMessage}</p>
          <button
            className="text-button"
            onClick={() => loadRepositories(new AbortController().signal)}
            type="button"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}
      {status === "success" && repositories.length === 0 && (
        <p className="repository-message">
          No public repositories to show yet. Visit the profile for updates.
        </p>
      )}
      {status === "success" && repositories.length > 0 && (
        <div className="repository-grid">
          {repositories.map((repository) => (
            <a
              className="repository-card"
              href={repository.html_url}
              key={repository.id}
              rel="noreferrer"
              target="_blank"
            >
              <span className="repository-name">
                {repository.name}
                <ArrowUpRight aria-hidden="true" size={16} />
              </span>
              <span className="repository-description">
                {repository.description || "No description provided."}
              </span>
              <span className="repository-meta">
                {repository.language && (
                  <span className="repo-language">
                    <span className="status-dot" />
                    {repository.language}
                  </span>
                )}
                <span>
                  <Star aria-hidden="true" size={14} />
                  {repository.stargazers_count}
                </span>
                <span>
                  <GitFork aria-hidden="true" size={14} />
                  {repository.forks_count}
                </span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
