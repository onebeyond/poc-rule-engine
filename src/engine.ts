import type { Rule } from "./types";

export interface RuleContext {
  tokens: string[];
}

export class RuleEngine<TContext> {
  constructor(private readonly rules: Rule<TContext>[]) {}

  async run(initialContext: TContext): Promise<TContext> {
    let ctx = initialContext;

    for (const rule of this.rules) {
      const result = rule.apply(ctx);
      // allow rules to be sync or async
      ctx = result instanceof Promise ? await result : result;
    }

    return ctx;
  }
}
