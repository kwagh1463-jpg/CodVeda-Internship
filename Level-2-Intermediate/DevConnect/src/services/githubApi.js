
const GITHUB_API = "https://api.github.com";

// Fetch a developer's GitHub profile
export async function fetchDeveloper(username) {
  const response = await fetch(
    `${GITHUB_API}/users/${encodeURIComponent(username.trim())}`
  );

  if (response.status === 404) {
    throw new Error("Developer not found. Check the GitHub username.");
  }

  if (response.status === 403) {
    throw new Error("GitHub API rate limit reached. Please try again later.");
  }

  if (!response.ok) {
    throw new Error("Something went wrong. Please try again.");
  }

  return await response.json();
}


// Search multiple GitHub developers

export async function searchDevelopers(query) {
  const response = await fetch(
    `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=10`
  );

  const data = await response.json();

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      const retryAfter = response.headers.get("Retry-After");
      const reset = response.headers.get("X-RateLimit-Reset");

      if (retryAfter) {
        throw new Error(
          `GitHub is temporarily limiting requests. Try again in ${retryAfter} seconds.`
        );
      }

      if (reset) {
        const waitSeconds = Math.max(
          0,
          Number(reset) - Math.floor(Date.now() / 1000)
        );

        throw new Error(
          `GitHub API limit reached. Try again in ${waitSeconds} seconds.`
        );
      }

      throw new Error(
        data.message || "GitHub is temporarily limiting requests."
      );
    }

    throw new Error(data.message || "Unable to search developers.");
  }

  return data.items;
}

