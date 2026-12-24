/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Semantic mode for metrics queries.
 * - `native`: Only include data matching the metric name specified in the query.
 * - `combined`: Include data for the named metric as well as equivalent metrics from other naming schemes (such as OpenTelemetry).
 */

export type FormulaAndFunctionMetricSemanticMode =
  | typeof NATIVE
  | typeof COMBINED
  | UnparsedObject;
export const NATIVE = "native";
export const COMBINED = "combined";
