import type { EnquiryIntentId } from '../config/company';

export interface EnquiryPayload {
  fullName: string;
  email: string;
  company: string;
  phone?: string;
  intent: EnquiryIntentId;
  serviceSlug: string;
  timeline?: string;
  message: string;
  sourcePath: string;
}

export interface EnquiryResponse {
  referenceId: string;
  submittedAt: string;
  mode: 'api' | 'preview';
  message: string;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '');

/**
 * Submits a project or consultation enquiry.
 * When VITE_API_BASE_URL is configured, posts to the ASP.NET Core endpoint `POST /api/enquiries`.
 * When unconfigured (frontend-only stage), simulates a clean submission with a reference ID.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResponse> {
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000),
    });

    if (!response.ok) {
      let detail = 'Unable to submit your enquiry right now. Please try again shortly.';
      try {
        const problem = (await response.json()) as { title?: string; detail?: string };
        if (problem.detail) detail = problem.detail;
        else if (problem.title) detail = problem.title;
      } catch {
        // Ignore JSON parse failure and use default error detail
      }
      throw new Error(detail);
    }

    const data = (await response.json()) as Partial<EnquiryResponse>;
    return {
      referenceId: data.referenceId ?? `TW-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: data.submittedAt ?? new Date().toISOString(),
      mode: 'api',
      message: data.message ?? 'Your enquiry has been received by the Turboworks team.',
    };
  }

  // Graceful frontend preview mode until ASP.NET Core API URL is configured
  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    referenceId: `TW-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    mode: 'preview',
    message:
      'Your enquiry was validated and recorded in preview mode. Connect VITE_API_BASE_URL to your ASP.NET Core API to enable live delivery.',
  };
}
