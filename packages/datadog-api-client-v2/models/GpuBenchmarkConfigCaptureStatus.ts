/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Whether every source of the configuration was read: `complete`, `partial` (a source could not be read) or `failed` (none could).
 */

export type GpuBenchmarkConfigCaptureStatus =
  | typeof COMPLETE
  | typeof PARTIAL
  | typeof FAILED
  | UnparsedObject;
export const COMPLETE = "complete";
export const PARTIAL = "partial";
export const FAILED = "failed";
