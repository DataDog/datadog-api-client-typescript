/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Where a setting was read: the deployment's manifest, its metrics, or its endpoint; or, for a configuration the client declared, `declared` or `baseten_api` (read from the Baseten API).
 */

export type GpuBenchmarkConfigSettingSource =
  | typeof MANIFEST
  | typeof METRICS
  | typeof ENDPOINT
  | typeof DECLARED
  | typeof BASETEN_API
  | UnparsedObject;
export const MANIFEST = "manifest";
export const METRICS = "metrics";
export const ENDPOINT = "endpoint";
export const DECLARED = "declared";
export const BASETEN_API = "baseten_api";
