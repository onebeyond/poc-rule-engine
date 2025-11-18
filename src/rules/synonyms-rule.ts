// synonym-rule.ts
import { Rule, RuleType, SynonymsRuleConfig } from "../types";
import { RuleContext } from "../engine";

export class SynonymRule implements Rule<RuleContext> {
  public readonly type: RuleType = "synonyms";

  constructor(private readonly config: SynonymsRuleConfig) {}

  apply(ctx: RuleContext): RuleContext {
    const map = new Map<string, string>();

    for (const group of this.config.groups) {
      // map variants -> canonical
      for (const variant of group.variants) {
        map.set(variant, group.canonical);
      }
      // ensure canonical stays canonical
      map.set(group.canonical, group.canonical);
    }

    const tokens = ctx.tokens.map((t) => map.get(t) ?? t);

    return {
      ...ctx,
      tokens,
    };
  }
}
