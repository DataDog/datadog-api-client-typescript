/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The tag that names a model deployment.
 */

export type GpuBenchmarkDeploymentTagKey =
  | typeof DYNAMO_GRAPH_DEPLOYMENT
  | typeof APP
  | typeof SERVICE
  | UnparsedObject;
export const DYNAMO_GRAPH_DEPLOYMENT = "dynamo_graph_deployment";
export const APP = "app";
export const SERVICE = "service";
