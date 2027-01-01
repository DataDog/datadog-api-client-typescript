/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * JSON:API type for creating deployment gate evaluation feedback.
 */

export type DeploymentGateEvaluationFeedbackRequestDataType =
  | typeof GATE_EVALUATION_FEEDBACK
  | UnparsedObject;
export const GATE_EVALUATION_FEEDBACK = "gate_evaluation_feedback";
