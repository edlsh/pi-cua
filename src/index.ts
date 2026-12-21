import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { createDesktopCore, formatSessionLabel, type DesktopHostAdapter, type DesktopOptions } from "@edlsh/cua-core";
import type { DesktopAPI, DesktopToolExposure, PromptEvent } from "./host.ts";

export { DesktopBackend, JEV_PROMPT, pruneScreenshots, redactTree, type DesktopOptions } from "@edlsh/cua-core";
export type { DesktopToolExposure } from "./host.ts";

export interface PiDesktopOptions extends DesktopOptions {
  /** Tool exposure passed to Pi's `registerTool()` for `desktop_observe`, `desktop_act`, and `desktop_driver`. */
  toolExposure?: DesktopToolExposure;
}

const TOOL_EXPOSURES = new Set<DesktopToolExposure>(["direct", "model-only", "codemode", "deferred", "hidden"]);

function parseToolExposure(value: unknown): DesktopToolExposure | undefined {
  return typeof value === "string" && TOOL_EXPOSURES.has(value as DesktopToolExposure)
    ? (value as DesktopToolExposure)
    : undefined;
}

function readToolExposureFromConfig(agentDir: string): DesktopToolExposure | undefined {
  try {
    const parsed = JSON.parse(readFileSync(join(agentDir, "pi-cua.json"), "utf8")) as { toolExposure?: unknown };
    return parseToolExposure(parsed?.toolExposure);
  } catch {
    return undefined;
  }
}

const DESKTOP_TOOL_NAMES = ["desktop_observe", "desktop_act", "desktop_driver"] as const;

export const DESKTOP_PROMPT = "For native macOS apps and windows, use desktop_observe and desktop_act (pi-cua), not AppleScript or shell UI scripting. Loop: desktop_observe action=state (use query to find a control) → desktop_act by [N] index, batching steps → read the returned state. Request screenshots only when the element tree is not enough.";

export function sessionLabel(sessionId: string, profile = process.env.PI_PROFILE || "default"): string {
  return formatSessionLabel("pi", sessionId, profile);
}

const BASE_ADAPTER: DesktopHostAdapter = {
  packageName: "pi-cua",
  sessionPrefix: "pi",
  profileEnvVar: "PI_PROFILE",
  defaultAgentDirHost: "pi",
  connectionSymbol: "pi-cua.cua-driver",
  desktopPrompt: DESKTOP_PROMPT,
  // Attach to toolGuidelines so Pi emits desktop guidance only when a desktop tool is declared
  // (active initially or loaded mid-run via tool_search). Fall back on hosts without toolGuidelines.
  appendSystemPrompt(event: PromptEvent, lines: string[]): undefined {
    const options = event.systemPromptOptions;
    if (!options) return undefined;
    if (options.toolGuidelines) {
      for (const name of DESKTOP_TOOL_NAMES) {
        const existing = options.toolGuidelines[name] ?? [];
        options.toolGuidelines[name] = [...existing, ...lines.filter(line => !existing.includes(line))];
      }
    } else {
      options.promptGuidelines.push(...lines);
    }
    return undefined;
  },
  hasSessionSwitch: false,
};

export function createDesktopExtension(options: PiDesktopOptions = {}): (pi: DesktopAPI) => void {
  return (pi: DesktopAPI) => {
    const agentDir = options.agentDir ?? (process.env.PI_CODING_AGENT_DIR?.trim() || join(homedir(), ".pi", "agent"));
    const toolExposure =
      options.toolExposure ??
      parseToolExposure(process.env.PI_CUA_TOOL_EXPOSURE?.trim()) ??
      readToolExposureFromConfig(agentDir);
    const adapter: DesktopHostAdapter = toolExposure
      ? { ...BASE_ADAPTER, toolMeta: () => ({ exposure: toolExposure }) }
      : BASE_ADAPTER;
    createDesktopCore(adapter, options)(pi);
  };
}

export default createDesktopExtension();
