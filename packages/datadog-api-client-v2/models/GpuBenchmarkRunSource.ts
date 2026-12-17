/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Who ran the run: `datadog` from Datadog's infrastructure, `cluster` in your cluster through its Private Action Runner, or `imported`: run by you and imported from its AIPerf summary.
 */

export type GpuBenchmarkRunSource =
  | typeof DATADOG
  | typeof CLUSTER
  | typeof IMPORTED
  | UnparsedObject;
export const DATADOG = "datadog";
export const CLUSTER = "cluster";
export const IMPORTED = "imported";
