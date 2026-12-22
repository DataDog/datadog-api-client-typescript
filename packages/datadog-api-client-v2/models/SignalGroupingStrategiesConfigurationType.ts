/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The signal grouping strategy configuration resource type.
 */

export type SignalGroupingStrategiesConfigurationType =
  | typeof SIGNAL_GROUPING_STRATEGIES_CONFIGURATION
  | UnparsedObject;
export const SIGNAL_GROUPING_STRATEGIES_CONFIGURATION =
  "signal_grouping_strategies_configuration";
