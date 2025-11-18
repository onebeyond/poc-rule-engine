export type RuleType = "synonyms" | "precedence";

/**
 * Runtime rule interface – used by RuleEngine.
 */
export interface Rule<TContext = unknown> {
  type: RuleType;
  apply(ctx: TContext): TContext | Promise<TContext>;
}

/**
 * Config types for each rule kind
 */
export interface SynonymsRuleConfig {
  type: "synonyms";
  groups: { canonical: string; variants: string[] }[];
}

export interface PrecedenceRuleConfig {
  type: "precedence";
  precedence: string[];
}

/**
 * Config-time rule definition (what you put into EngineConfig).
 */
export interface RuleDefinition {
  type: RuleType;
  config: unknown;
}

export interface EngineConfig {
  rules: RuleDefinition[];
}

/**
 * Factory that converts a config-time RuleDefinition
 * into a runtime Rule<Ctx>.
 */
export type RuleFactory<TContext> = (
  definition: RuleDefinition
) => Rule<TContext>;
