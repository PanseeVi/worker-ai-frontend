// API client for Worker System backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ============ Types ============
export interface WorkerConfig {
  name: string;
  description?: string;
  steps: string[] | Record<string, any>[];
}

export interface WorkerInput {
  [key: string]: string | number | boolean;
}

export interface WorkerLog {
  step: string;
  message: string;
  success: boolean;
}

export interface WorkerResult {
  success: boolean;
  result: Record<string, any>;
  logs: WorkerLog[];
  errors: string[];
}

export interface ConfigInfo {
  name: string;
  description: string;
  steps: number;
  step_names: string[];
}

export interface ListConfigsResponse {
  total: number;
  configs: ConfigInfo[];
}

// ============ Error Handling ============
class APIError extends Error {
  constructor(
    public status: number,
    public message: string,
  ) {
    super(message);
    this.name = "APIError";
  }
}

// ============ Request Wrapper ============
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new APIError(
        response.status,
        `API Error: ${response.status} ${response.statusText}`,
      );
    }

    const data = await response.json();
    return data as T;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }

    if (error instanceof Error) {
      throw new APIError(0, `Network error: ${error.message}`);
    }

    throw new APIError(0, "Unknown error occurred");
  }
}

// ============ Config API ============
export async function listConfigs(): Promise<ListConfigsResponse> {
  return request<ListConfigsResponse>("/configs");
}

export async function getConfig(name: string): Promise<WorkerConfig> {
  return request<WorkerConfig>(`/configs/${name}`);
}

// ============ Worker API ============
export async function runWorker(
  config: WorkerConfig,
  input: WorkerInput,
): Promise<WorkerResult> {
  return request<WorkerResult>("/run-worker", {
    method: "POST",
    body: JSON.stringify({ worker: config, input }),
  });
}

export async function runConfigWorker(
  configName: string,
  input: WorkerInput,
): Promise<WorkerResult> {
  return request<WorkerResult>(`/run-config/${configName}`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

// ============ Health Check ============
export async function healthCheck(): Promise<boolean> {
  try {
    await request("/health");
    return true;
  } catch {
    return false;
  }
}
