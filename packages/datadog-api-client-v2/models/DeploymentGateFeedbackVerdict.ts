/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * User verdict on whether the gate or rule evaluation outcome was correct.
 * - `correct`: The evaluation outcome was accurate.
 * - `incorrect`: The evaluation outcome was wrong (for example, a false positive or false negative).
 */

export type DeploymentGateFeedbackVerdict =
  | typeof CORRECT
  | typeof INCORRECT
  | UnparsedObject;
export const CORRECT = "correct";
export const INCORRECT = "incorrect";
