/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Holdout analysis phase whose latest successful results to return.
 */

export type ExperimentsHoldoutResultsPhase =
  | typeof PRELIMINARY
  | typeof PRIMARY
  | UnparsedObject;
export const PRELIMINARY = "preliminary";
export const PRIMARY = "primary";
