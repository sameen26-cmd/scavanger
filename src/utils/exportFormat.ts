import type { GeneratedClue, HuntOptions } from '../types/hunt';

export function formatClueText(
  clues: GeneratedClue[],
  options: HuntOptions,
  includeAnswerKey: boolean
): string {
  const title = options.title.trim() || 'Freshers’ Campus Scavenger Hunt';
  const lines: string[] = [
    title.toUpperCase(),
    `Scheme: ${options.scheme.toUpperCase()}  •  Difficulty: ${options.difficulty}  •  Tone: ${options.tone}`,
    '='.repeat(Math.min(title.length + 6, 48)),
    '',
  ];

  if (options.startNote.trim()) {
    lines.push(`START NOTE: ${options.startNote.trim()}`, '');
  }

  clues.forEach((clue) => {
    const label = clue.stopNumber === 5 ? `CLUE ${clue.stopNumber} OF 5 (GRAND FINALE)` : `CLUE ${clue.stopNumber} OF 5`;
    lines.push(label);
    clue.lines.forEach((line) => lines.push(`  ${line}`));
    if (includeAnswerKey) {
      lines.push(`  [ANSWER: ${clue.locationName}${clue.locationDetail ? ` — ${clue.locationDetail}` : ''} | Code: ${clue.checkInCode}]`);
    }
    lines.push('');
  });

  return lines.join('\n').trim();
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatHuntJson(clues: GeneratedClue[], options: HuntOptions): string {
  return JSON.stringify(
    {
      title: options.title.trim() || 'Freshers’ Campus Scavenger Hunt',
      options,
      exportedAt: new Date().toISOString(),
      stops: clues.map((c) => ({
        stopNumber: c.stopNumber,
        clueLines: c.lines,
        hint: c.hint,
        answerLocation: c.locationName,
        landmarkDetail: c.locationDetail,
        checkInCode: c.checkInCode,
        rhymeScheme: c.rhymeScheme,
      })),
    },
    null,
    2
  );
}

export function slugifyFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  return slug || 'campus-scavenger-hunt';
}
