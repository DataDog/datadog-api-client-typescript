import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * Target third-party integration type for a `ROUTE_TO_INTEGRATION` action. Derived server-side from the referenced integration template.
 */
export type AutomationRuleActionIntegrationType =
  | typeof JIRA
  | typeof SERVICENOW
  | typeof LINEAR
  | UnparsedObject;
export const JIRA = "JIRA";
export const SERVICENOW = "SERVICENOW";
export const LINEAR = "LINEAR";
