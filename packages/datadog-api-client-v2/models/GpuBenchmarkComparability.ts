/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Whether two runs measure the same thing. `settings_changed`: a field of the run definition differs; across benchmarks, only the workload and the request body count. `source_changed`: the settings match, but only one of the runs was imported, so they were measured from different networks.
 */

export type GpuBenchmarkComparability =
  | typeof COMPARABLE
  | typeof SETTINGS_CHANGED
  | typeof SOURCE_CHANGED
  | UnparsedObject;
export const COMPARABLE = "comparable";
export const SETTINGS_CHANGED = "settings_changed";
export const SOURCE_CHANGED = "source_changed";
