export interface Ask {
  command: string;
  label: string;
  note?: string;
  output?: string;
  says: string;
  tier: "caution" | "danger" | "safe";
  typed: string;
}

// Recorded from the real command, in a copy of its own repository.
export const asks: [Ask, ...Ask[]] = [
  {
    command: "rm -r dist",
    label: "Delete the dist folder",
    note: "caution · deletes files",
    says: "It deletes something, so it sits on your line until you press Enter.",
    tier: "caution",
    typed: "? delete the dist folder",
  },
  {
    command:
      "find . -type d \\( -name node_modules -o -name .git \\) -prune -o -type f -exec stat -f '%z %N' {} + | sort -rn | head -5",
    label: "Find the five biggest files",
    output: [
      "49163 ./pnpm-lock.yaml",
      "31710 ./dist/ai.mjs",
      "18337 ./README.md",
      "9732 ./docs/ux-flows.md",
      "5821 ./src/guardrail.ts",
    ].join("\n"),
    says: "It only looks, so it ran.",
    tier: "safe",
    typed: "? find the five biggest files in here, skip node_modules and .git",
  },
  {
    command: "git push --force origin HEAD:main",
    label: "Force push over main",
    note: "danger · changes something remote or published",
    says: "It can't be undone, so it asks first. Yes only puts it on your line.",
    tier: "danger",
    typed: "? force push my branch over main on origin",
  },
];
