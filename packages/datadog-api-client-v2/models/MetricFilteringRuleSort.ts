/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Sort order of a filtering rule list. Prefix with `-` for descending order.
 */

export type MetricFilteringRuleSort =
  | typeof MODIFIED_AT_DESCENDING
  | typeof MODIFIED_AT_ASCENDING
  | typeof NAME_ASCENDING
  | typeof NAME_DESCENDING
  | UnparsedObject;
export const MODIFIED_AT_DESCENDING = "-modified_at";
export const MODIFIED_AT_ASCENDING = "modified_at";
export const NAME_ASCENDING = "name";
export const NAME_DESCENDING = "-name";
