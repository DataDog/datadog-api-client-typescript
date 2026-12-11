import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The ticketing system to create tickets in. `case_management` is Datadog Work Management, formerly called Case Management.
 */
export type TicketCreationTarget =
  | typeof JIRA
  | typeof CASE_MANAGEMENT
  | typeof LINEAR
  | UnparsedObject;
export const JIRA = "jira";
export const CASE_MANAGEMENT = "case_management";
export const LINEAR = "linear";
