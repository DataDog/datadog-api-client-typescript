/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Whether the skip reason indicates a problem to fix or expected behavior.
 */

export type ErrorTrackingSkipReasonSeverity =
  | typeof NEEDS_ATTENTION
  | typeof BY_DESIGN
  | UnparsedObject;
export const NEEDS_ATTENTION = "needs_attention";
export const BY_DESIGN = "by_design";
