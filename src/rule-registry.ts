import type {
  RuleType,
  RuleFactory,
  EngineConfig,
  Rule,
  SynonymsRuleConfig,
  PrecedenceRuleConfig,
} from "./types";
import { RuleEngine, type RuleContext } from "./engine";
import { SynonymRule } from "./rules/synonyms-rule";
import { PrecedenceRule } from "./rules/precedence-rule";

// Factory registry: from type -> function that builds a runtime Rule<RuleContext>
const ruleRegistry: Record<RuleType, RuleFactory<RuleContext>> = {
  synonyms: (definition) => {
    const config = definition.config as SynonymsRuleConfig;
    return new SynonymRule(config);
  },
  precedence: (definition) => {
    const config = definition.config as PrecedenceRuleConfig;
    return new PrecedenceRule(config, {
      maxTokens: 3,
    });
  },
};

// Build the engine from the declarative EngineConfig
export function buildEngineFromConfig(
  config: EngineConfig
): RuleEngine<RuleContext> {
  const rules: Rule<RuleContext>[] = config.rules.map((def) => {
    const factory = ruleRegistry[def.type];
    if (!factory) {
      throw new Error(`Unknown rule type: ${def.type}`);
    }
    return factory(def);
  });

  return new RuleEngine<RuleContext>(rules);
}
