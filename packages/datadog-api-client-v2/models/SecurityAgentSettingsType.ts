/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Resource type for Bits Security Analyst settings.
 */

export type SecurityAgentSettingsType =
  | typeof SECURITY_AGENT_SETTINGS
  | UnparsedObject;
export const SECURITY_AGENT_SETTINGS = "security_agent_settings";
