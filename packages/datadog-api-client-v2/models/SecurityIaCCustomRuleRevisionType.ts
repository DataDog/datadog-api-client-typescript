/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The type of the resource. The value is always `iac_custom_rule_revisions`.
 */

export type SecurityIaCCustomRuleRevisionType =
  | typeof IAC_CUSTOM_RULE_REVISIONS
  | UnparsedObject;
export const IAC_CUSTOM_RULE_REVISIONS = "iac_custom_rule_revisions";
