/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CellScope } from "./CellScope";
import { CohortScope } from "./CohortScope";
import { ReturnPeriodScope } from "./ReturnPeriodScope";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Defines the scope at which we compute the retention query
 * This can be at the cohort (row) level, return period (column) level, or cell level.
 */

export type ComputationScope =
  | CohortScope
  | ReturnPeriodScope
  | CellScope
  | UnparsedObject;
