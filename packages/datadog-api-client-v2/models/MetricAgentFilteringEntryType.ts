/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Agent filtering entry type.
 */

export type MetricAgentFilteringEntryType =
  | typeof METRIC_AGENT_FILTERING_METRIC_NAMES
  | typeof METRIC_AGENT_FILTERING_PREFIXES
  | typeof METRIC_AGENT_FILTERING_EXCEPT_PREFIXES
  | typeof METRIC_AGENT_FILTERING_EXCEPT_METRIC_NAMES
  | UnparsedObject;
export const METRIC_AGENT_FILTERING_METRIC_NAMES =
  "metric_agent_filtering_metric_names";
export const METRIC_AGENT_FILTERING_PREFIXES =
  "metric_agent_filtering_prefixes";
export const METRIC_AGENT_FILTERING_EXCEPT_PREFIXES =
  "metric_agent_filtering_except_prefixes";
export const METRIC_AGENT_FILTERING_EXCEPT_METRIC_NAMES =
  "metric_agent_filtering_except_metric_names";
