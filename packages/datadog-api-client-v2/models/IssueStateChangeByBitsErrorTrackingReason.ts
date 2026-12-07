/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Why the issue state changed.
 */

export type IssueStateChangeByBitsErrorTrackingReason =
  | typeof BITS_ERROR_TRACKING
  | UnparsedObject;
export const BITS_ERROR_TRACKING = "BITS_ERROR_TRACKING";
