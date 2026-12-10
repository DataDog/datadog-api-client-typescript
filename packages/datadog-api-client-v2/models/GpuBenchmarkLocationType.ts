/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Where runs execute: `datadog` sends traffic from Datadog's infrastructure to a public endpoint; `cluster` runs a Kubernetes Job in your cluster, through the Private Action Runner of its Cluster Agent.
 */

export type GpuBenchmarkLocationType =
  | typeof DATADOG
  | typeof CLUSTER
  | UnparsedObject;
export const DATADOG = "datadog";
export const CLUSTER = "cluster";
