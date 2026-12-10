/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Where the declared configuration came from: written by hand (`declared`), or read from the Baseten API (`baseten_api`).
 */

export type GpuBenchmarkEndpointConfigSource =
  | typeof DECLARED
  | typeof BASETEN_API
  | UnparsedObject;
export const DECLARED = "declared";
export const BASETEN_API = "baseten_api";
