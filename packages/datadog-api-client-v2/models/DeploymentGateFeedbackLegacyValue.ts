/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Legacy feedback alias accepted when `verdict` is omitted.
 * - `accurate`: Maps to `correct`.
 * - `false_positive`: Maps to `incorrect`.
 */

export type DeploymentGateFeedbackLegacyValue =
  | typeof ACCURATE
  | typeof FALSE_POSITIVE
  | UnparsedObject;
export const ACCURATE = "accurate";
export const FALSE_POSITIVE = "false_positive";
