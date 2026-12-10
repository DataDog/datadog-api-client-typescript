/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The status of a benchmark dataset, `uploading` until its upload completes, then `ready`. A dataset in a cluster has nothing to upload, and is `ready` once created.
 */

export type GpuBenchmarkDatasetStatus =
  | typeof UPLOADING
  | typeof READY
  | UnparsedObject;
export const UPLOADING = "uploading";
export const READY = "ready";
