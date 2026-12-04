/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A protection preset, which makes a predefined set of Datadog-managed WAF rules blocking.
 */

export type ApplicationSecurityPolicyProtectionPreset =
  | typeof ATTACK_TOOLS
  | typeof RASP
  | typeof ALL_CONFIDENCE_ONE
  | UnparsedObject;
export const ATTACK_TOOLS = "attack-tools";
export const RASP = "rasp";
export const ALL_CONFIDENCE_ONE = "all-confidence-one";
