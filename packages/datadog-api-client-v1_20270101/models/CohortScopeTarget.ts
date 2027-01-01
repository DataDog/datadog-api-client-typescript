/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CohortScopeTargetAggregation } from "./CohortScopeTargetAggregation";
import { CohortScopeTargetIndex } from "./CohortScopeTargetIndex";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Cohort Scope Target.
 */

export type CohortScopeTarget =
  | CohortScopeTargetIndex
  | CohortScopeTargetAggregation
  | UnparsedObject;
