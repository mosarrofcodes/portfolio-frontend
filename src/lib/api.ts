const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface ApiErrorBody {
  error?: string;
  details?: Array<{ field: string; message: string }>;
}

// Shared helper so every frontend request talks to your Express backend cleanly
export async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    let message = `API error ${res.status}`;
    try {
      const body = (await res.json()) as ApiErrorBody;
      if (body.details && body.details.length > 0) {
        message = body.details.map((d) => d.message).join(" · ");
      } else if (body.error) {
        message = body.error;
      }
    } catch {
      // Keep default status error if response body is not JSON
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}
