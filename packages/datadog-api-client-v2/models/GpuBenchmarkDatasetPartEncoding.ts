/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The encoding of an uploaded part, `gzip` when the part was sent gzipped, `identity` otherwise.
 */

export type GpuBenchmarkDatasetPartEncoding =
  | typeof GZIP
  | typeof IDENTITY
  | UnparsedObject;
export const GZIP = "gzip";
export const IDENTITY = "identity";
