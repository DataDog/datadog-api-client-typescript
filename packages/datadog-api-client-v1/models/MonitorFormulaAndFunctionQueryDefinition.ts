/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition } from "./MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition";
import { MonitorFormulaAndFunctionAggregateFilteredQueryDefinition } from "./MonitorFormulaAndFunctionAggregateFilteredQueryDefinition";
import { MonitorFormulaAndFunctionApmMetricQueryDefinition } from "./MonitorFormulaAndFunctionApmMetricQueryDefinition";
import { MonitorFormulaAndFunctionCostQueryDefinition } from "./MonitorFormulaAndFunctionCostQueryDefinition";
import { MonitorFormulaAndFunctionDataJobsQueryDefinition } from "./MonitorFormulaAndFunctionDataJobsQueryDefinition";
import { MonitorFormulaAndFunctionDataQualityQueryDefinition } from "./MonitorFormulaAndFunctionDataQualityQueryDefinition";
import { MonitorFormulaAndFunctionEventQueryDefinition } from "./MonitorFormulaAndFunctionEventQueryDefinition";
import { MonitorFormulaAndFunctionMetricQueryDefinition } from "./MonitorFormulaAndFunctionMetricQueryDefinition";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A formula and function query.
 */

export type MonitorFormulaAndFunctionQueryDefinition =
  | MonitorFormulaAndFunctionEventQueryDefinition
  | MonitorFormulaAndFunctionCostQueryDefinition
  | MonitorFormulaAndFunctionDataQualityQueryDefinition
  | MonitorFormulaAndFunctionDataJobsQueryDefinition
  | MonitorFormulaAndFunctionAggregateAugmentedQueryDefinition
  | MonitorFormulaAndFunctionAggregateFilteredQueryDefinition
  | MonitorFormulaAndFunctionMetricQueryDefinition
  | MonitorFormulaAndFunctionApmMetricQueryDefinition
  | UnparsedObject;
