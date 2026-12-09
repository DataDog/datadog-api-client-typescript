/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Resource type for Bits Security Analyst global knowledge.
 */

export type SecurityAgentGlobalKnowledgeType =
  | typeof GLOBAL_KNOWLEDGE
  | UnparsedObject;
export const GLOBAL_KNOWLEDGE = "global_knowledge";
