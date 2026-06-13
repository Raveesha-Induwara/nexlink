const BASE_API = import.meta.env.VITE_BASE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;
const DOMAIN = import.meta.env.VITE_DOMAIN;

export interface ShortenRequest {
  url: string;
  custom_id?: string;
}

export interface ShortenResponse {
  short_url: string;
  original_url: string;
  custom_id?: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export async function shortenUrl(
  request: ShortenRequest,
): Promise<ShortenResponse> {
  try {
    const response = await fetch(`${BASE_API}/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify(request),
    });

    const data = await response.json();

    if (response.status === 409) {
      throw new Error(
        data.error || "Custom ID already exists. Please choose another.",
        { cause: data },
      );
    } else if (!response.ok) {
      throw new Error(data.message || "Failed to shorten URL");
    }

    return {
      short_url: `${DOMAIN}/${data.custom_id || data.short_id}`,
      original_url: request.url,
      custom_id: data.custom_id,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to connect to the service", { cause: error });
  }
}
