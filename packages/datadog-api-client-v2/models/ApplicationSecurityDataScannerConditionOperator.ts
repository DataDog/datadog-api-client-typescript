/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The operator used to match the parameter name (`key`) or value (`value`) of an API request or response.
 * - `match_regex`: matches when the regular expression in `parameters.regex` matches.
 * - `match_regex_with_checksum`: matches when the regular expression in `parameters.regex` matches
 *   and the match also passes a checksum validation.
 * - `phrase_match`: matches when one of the phrases in `parameters.list` is found.
 * - `exact_match`: matches when the scanned string is exactly one of the strings in `parameters.list`.
 */

export type ApplicationSecurityDataScannerConditionOperator =
  | typeof MATCH_REGEX
  | typeof MATCH_REGEX_WITH_CHECKSUM
  | typeof PHRASE_MATCH
  | typeof EXACT_MATCH
  | UnparsedObject;
export const MATCH_REGEX = "match_regex";
export const MATCH_REGEX_WITH_CHECKSUM = "match_regex_with_checksum";
export const PHRASE_MATCH = "phrase_match";
export const EXACT_MATCH = "exact_match";
