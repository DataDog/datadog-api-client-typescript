/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Holdout variant results resource type.
 */

export type ExperimentsHoldoutVariantResultsV2DTODataType =
  | typeof HOLDOUT_VARIANT_RESULTS
  | UnparsedObject;
export const HOLDOUT_VARIANT_RESULTS = "holdout-variant-results";
