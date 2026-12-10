/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How a dataset is replayed: `concurrency` has `concurrency` users replay its sessions, honoring their recorded delays; `timestamps` sends each request at its recorded time, with `concurrency` as a cap and no warm-up, and needs a dataset whose records all have a timestamp.
 */

export type GpuBenchmarkDatasetReplay =
  | typeof CONCURRENCY
  | typeof TIMESTAMPS
  | UnparsedObject;
export const CONCURRENCY = "concurrency";
export const TIMESTAMPS = "timestamps";
