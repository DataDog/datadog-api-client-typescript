/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Resource type for a Bits Security Analyst situational knowledge version.
 */

export type SecurityAgentSituationalKnowledgeVersionType =
  | typeof SITUATIONAL_KNOWLEDGE_VERSION
  | UnparsedObject;
export const SITUATIONAL_KNOWLEDGE_VERSION = "situational_knowledge_version";
