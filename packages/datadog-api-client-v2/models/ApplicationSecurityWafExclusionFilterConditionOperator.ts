/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The operator used to match the condition inputs. Exclusion filter conditions only use `inputs`, `regex`, `list`, and `options`, so operators that need a value to compare against are not available.
 */

export type ApplicationSecurityWafExclusionFilterConditionOperator =
  | typeof MATCH_REGEX
  | typeof NOT_MATCH_REGEX
  | typeof PHRASE_MATCH
  | typeof NOT_PHRASE_MATCH
  | typeof EXACT_MATCH
  | typeof NOT_EXACT_MATCH
  | typeof IP_MATCH
  | typeof NOT_IP_MATCH
  | typeof IS_XSS
  | typeof IS_SQLI
  | typeof EXISTS
  | typeof NOT_EXISTS
  | UnparsedObject;
export const MATCH_REGEX = "match_regex";
export const NOT_MATCH_REGEX = "!match_regex";
export const PHRASE_MATCH = "phrase_match";
export const NOT_PHRASE_MATCH = "!phrase_match";
export const EXACT_MATCH = "exact_match";
export const NOT_EXACT_MATCH = "!exact_match";
export const IP_MATCH = "ip_match";
export const NOT_IP_MATCH = "!ip_match";
export const IS_XSS = "is_xss";
export const IS_SQLI = "is_sqli";
export const EXISTS = "exists";
export const NOT_EXISTS = "!exists";
