/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How to read an estimated count: `exact` when the count is exact, `approximate` when it
 * is about `value`, and `less_than` when it is below `value`.
 */

export type LogsPatternCountEstimateKind =
  | typeof EXACT
  | typeof APPROXIMATE
  | typeof LESS_THAN
  | UnparsedObject;
export const EXACT = "exact";
export const APPROXIMATE = "approximate";
export const LESS_THAN = "less_than";
