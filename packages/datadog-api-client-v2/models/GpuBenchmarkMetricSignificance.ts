/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Whether a delta is beyond noise: the Welch t-test (p < 0.05) for means, a 2% band otherwise.
 */

export type GpuBenchmarkMetricSignificance =
  | typeof SIGNIFICANT
  | typeof WITHIN_NOISE
  | UnparsedObject;
export const SIGNIFICANT = "significant";
export const WITHIN_NOISE = "within_noise";
