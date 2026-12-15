/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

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
