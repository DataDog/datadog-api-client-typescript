/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CompositeEventsPlatformQueryDefinition } from "./CompositeEventsPlatformQueryDefinition";
import { FormulaAndFunctionMetricQueryDefinition } from "./FormulaAndFunctionMetricQueryDefinition";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Query types which can be used as base queries in the composite queries API
 * These can be used as the left side of a joined query, which this API calls the base_query
 */

export type CompositeSourceBaseQuery =
  | FormulaAndFunctionMetricQueryDefinition
  | CompositeEventsPlatformQueryDefinition
  | UnparsedObject;
