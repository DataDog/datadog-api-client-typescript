/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Deployment status of the rule to the Agents.
 * - `deployed`: every Agent applied the latest version of the rule.
 * - `in_progress`: the rule changed less than 5 minutes ago and some Agents haven't applied it yet.
 * - `partially_deployed`: some Agents still hadn't applied the rule 5 minutes after it changed.
 * - `unknown`: the deployment status couldn't be retrieved.
 */

export type MetricTagAggregationRuleDeploymentStatus =
  | typeof DEPLOYED
  | typeof IN_PROGRESS
  | typeof PARTIALLY_DEPLOYED
  | typeof UNKNOWN
  | UnparsedObject;
export const DEPLOYED = "deployed";
export const IN_PROGRESS = "in_progress";
export const PARTIALLY_DEPLOYED = "partially_deployed";
export const UNKNOWN = "unknown";
