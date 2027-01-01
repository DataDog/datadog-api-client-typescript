/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The type of the resource. Always `security_agent_detection_rule`.
 */

export type SecurityAgentDetectionRuleType =
  | typeof SECURITY_AGENT_DETECTION_RULE
  | UnparsedObject;
export const SECURITY_AGENT_DETECTION_RULE = "security_agent_detection_rule";
