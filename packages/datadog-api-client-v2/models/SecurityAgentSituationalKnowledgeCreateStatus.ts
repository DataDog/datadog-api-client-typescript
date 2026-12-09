/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Initial status of a new situational knowledge entry, `enabled` (active during investigations) or `disabled` (paused).
 */

export type SecurityAgentSituationalKnowledgeCreateStatus =
  | typeof ENABLED
  | typeof DISABLED
  | UnparsedObject;
export const ENABLED = "enabled";
export const DISABLED = "disabled";
