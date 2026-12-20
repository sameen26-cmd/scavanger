export function detectProvider(env?: Record<string, string | undefined>): string | null;

export function generateWithAi(
  locations: unknown[],
  options: Record<string, unknown>,
  env?: Record<string, string | undefined>
): Promise<{ provider: string; clues: unknown[] }>;
