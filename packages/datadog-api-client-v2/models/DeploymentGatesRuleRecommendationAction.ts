/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The suggested follow-up action.
 * - `rollback`: Roll the deployment back.
 * - `roll_forward`: Keep the deployment and ship a fix forward.
 * - `none`: No appropriate follow-up could be identified.
 */

export type DeploymentGatesRuleRecommendationAction =
  | typeof ROLLBACK
  | typeof ROLL_FORWARD
  | typeof NONE
  | UnparsedObject;
export const ROLLBACK = "rollback";
export const ROLL_FORWARD = "roll_forward";
export const NONE = "none";
