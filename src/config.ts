import type { EngineConfig } from "./types";
import { buildEngineFromConfig } from "./rule-registry";

const config: EngineConfig = {
  rules: [
    {
      type: "synonyms",
      config: {
        groups: [
          { canonical: "A", variants: ["a1", "a2", "a3"] },
          { canonical: "B", variants: ["b1", "b3"] },
          { canonical: "C", variants: ["c1", "c4"] },
          { canonical: "Z", variants: ["z1"] },
        ],
      },
    },
    {
      type: "precedence",
      config: {
        precedence: ["A", "B", "C", "D", "E", "F", "Z"],
      },
    },
  ],
};

export const engineFromConfig = buildEngineFromConfig(config);
