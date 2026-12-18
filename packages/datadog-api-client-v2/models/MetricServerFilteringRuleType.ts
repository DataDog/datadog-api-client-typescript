/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Server filtering rule resource type.
 */

export type MetricServerFilteringRuleType =
  | typeof METRIC_SERVER_FILTERING_RULES
  | UnparsedObject;
export const METRIC_SERVER_FILTERING_RULES = "metric_server_filtering_rules";
