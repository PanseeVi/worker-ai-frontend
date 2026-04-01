// API client for Worker System backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface WorkerConfig {
  name: string;
  description?: string;
  steps: string[] | Record<string, any>[];
}

export interface WorkerInput {
  [key: string]: string | number | boolean;
}

export interface WorkerResult {
  success: boolean;
  result: Record<string, any>;
  logs: any[];
  errors: string[];
}

export interface ConfigInfo {
  name: string;
  description: string;
  steps: number;
  step_names: string[];
}

// Run worker with inline config
export async function runWorker(
  config: WorkerConfig,
  input: WorkerInput
): Promise<WorkerResult> {
  const response = await fetch(`${API_BASE_URL}/run-worker`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ worker: config, input }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

// Run worker using config file
export async function runConfigWorker(
  configName: string,
  input: WorkerInput
): Promise<WorkerResult> {
  const response = await fetch(`${API_BASE_URL}/run-config/${configName}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

// List available configs
export async function listConfigs(): Promise<{
  total: number;
  configs: ConfigInfo[];
}> {
  const response = await fetch(`${API_BASE_URL}/configs`);

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

// Get specific config
export async function getConfig(name: string): Promise<WorkerConfig> {
  const response = await fetch(`${API_BASE_URL}/configs/${name}`);

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

// Health check
export async function healthCheck(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.ok;
  } catch {
    return false;
  }
}
