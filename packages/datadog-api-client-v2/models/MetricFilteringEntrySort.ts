/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Sort order of a filtering entry list. Prefix with `-` for descending order.
 */

export type MetricFilteringEntrySort =
  | typeof VALUE_ASCENDING
  | typeof VALUE_DESCENDING
  | typeof UPDATED_TIMESTAMP_ASCENDING
  | typeof UPDATED_TIMESTAMP_DESCENDING
  | UnparsedObject;
export const VALUE_ASCENDING = "value";
export const VALUE_DESCENDING = "-value";
export const UPDATED_TIMESTAMP_ASCENDING = "updated_timestamp";
export const UPDATED_TIMESTAMP_DESCENDING = "-updated_timestamp";
