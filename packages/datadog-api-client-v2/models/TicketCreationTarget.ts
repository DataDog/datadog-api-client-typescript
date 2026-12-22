/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The ticketing system to create tickets in. `case_management` is Datadog Work Management, formerly called Case Management. `linear` is not available on the Government sites (US1-FED and US2-FED).
 */

export type TicketCreationTarget =
  | typeof JIRA
  | typeof CASE_MANAGEMENT
  | typeof LINEAR
  | typeof SERVICENOW
  | UnparsedObject;
export const JIRA = "jira";
export const CASE_MANAGEMENT = "case_management";
export const LINEAR = "linear";
export const SERVICENOW = "servicenow";
