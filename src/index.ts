import { engineFromConfig } from "./config";
import type { RuleContext } from "./engine";

const initialCtx: RuleContext = {
  tokens: ["a1", "b1", "c1", "a2", "z1", "a3", "c4", "b3"],
};

const result = await engineFromConfig.run(initialCtx);
console.log("result", result);
