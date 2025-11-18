import type { Rule, PrecedenceRuleConfig } from "../types";
import { RuleContext } from "../engine";

interface PrecedenceRuleOptions {
  maxTokens?: number;
}

export class PrecedenceRule implements Rule<RuleContext> {
  public readonly type = "precedence" as const;

  constructor(
    private readonly config: PrecedenceRuleConfig,
    private readonly options: PrecedenceRuleOptions = {}
  ) {}

  apply(ctx: RuleContext): RuleContext {
    const precedenceIndex = new Map<string, number>();

    this.config.precedence.forEach((token, index) => {
      precedenceIndex.set(token, index);
    });

    // unique tokens from the context
    const unique = Array.from(new Set(ctx.tokens));

    // sort by precedence if known, otherwise to the end
    unique.sort((a, b) => {
      const ai = precedenceIndex.get(a);
      const bi = precedenceIndex.get(b);

      if (ai == null && bi == null) return 0;
      if (ai == null) return 1;
      if (bi == null) return -1;
      return ai - bi;
    });

    // if you want to *only* keep those that appear in the precedence list:
    const filtered = unique.filter((t) => precedenceIndex.has(t));

    // if you want to cap to top N tokens (e.g. 3 → ["A", "B", "C"]):
    const maxTokens = this.options.maxTokens ?? filtered.length;
    const tokens = filtered.slice(0, maxTokens);

    return {
      ...ctx,
      tokens,
    };
  }
}
