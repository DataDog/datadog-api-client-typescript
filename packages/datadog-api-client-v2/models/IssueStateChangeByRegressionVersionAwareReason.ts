/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Why the issue state changed.
 */

export type IssueStateChangeByRegressionVersionAwareReason =
  | typeof REGRESSION_VERSION_AWARE
  | UnparsedObject;
export const REGRESSION_VERSION_AWARE = "REGRESSION_VERSION_AWARE";
