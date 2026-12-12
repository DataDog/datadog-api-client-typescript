/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The status of a procedure. Bits Security Analyst follows `enabled` procedures only. These operations only
 * ever return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them.
 */

export type SecurityAgentProceduralKnowledgeStatus =
  | typeof ENABLED
  | typeof DISABLED
  | UnparsedObject;
export const ENABLED = "enabled";
export const DISABLED = "disabled";
