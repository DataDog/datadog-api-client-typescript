import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The type of automated action to perform when the rule triggers. `EXECUTE_WORKFLOW` runs a Datadog workflow; `ASSIGN_AGENT` assigns an AI agent to the work item; `ROUTE_TO_INTEGRATION` routes the work item to a third-party ticket using an integration template.
 */
export type AutomationRuleActionType =
  | typeof EXECUTE_WORKFLOW
  | typeof ASSIGN_AGENT
  | typeof ROUTE_TO_INTEGRATION
  | UnparsedObject;
export const EXECUTE_WORKFLOW = "EXECUTE_WORKFLOW";
export const ASSIGN_AGENT = "ASSIGN_AGENT";
export const ROUTE_TO_INTEGRATION = "ROUTE_TO_INTEGRATION";
