/** pi extension entry: registers the ask_question tool and /grill-me mode. */

import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";
import { registerGrillMe } from "./lib/grill-me.ts";
import { createQuestionObserver } from "./lib/question-observer.ts";
import { createAskQuestionTool } from "./lib/tool.ts";

export default function askQuestion(pi: ExtensionAPI): void {
  const tool = createAskQuestionTool(pi, createQuestionObserver(pi));
  pi.registerTool(tool);
  // A session without a dialog UI cannot show a question: print mode, JSON mode, and SDK hosts that
  // bind no UI, such as subagent children. Reconcile exposure whenever UI availability changes so a
  // headless session that later binds a UI offers ask_question again.
  let exposure: "direct" | "hidden" = "direct";
  const reconcileExposure = (_event: unknown, ctx: ExtensionContext): void => {
    const nextExposure = ctx.hasUI ? "direct" : "hidden";
    if (nextExposure !== exposure) {
      exposure = nextExposure;
      pi.registerTool({ ...tool, exposure });
    }
  };
  pi.on("session_start", reconcileExposure);
  // Pi announces no session start to an SDK session that never binds extensions.
  // This event precedes the first request of every run.
  pi.on("before_agent_start", reconcileExposure);
  registerGrillMe(pi);
}
