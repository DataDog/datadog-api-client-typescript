/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Holdout results refresh resource type.
 */

export type ExperimentsHoldoutResultsRefreshV2DTODataType =
  | typeof HOLDOUT_RESULTS_REFRESH
  | UnparsedObject;
export const HOLDOUT_RESULTS_REFRESH = "holdout-results-refresh";
