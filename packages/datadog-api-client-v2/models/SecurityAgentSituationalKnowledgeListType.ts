/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of the situational knowledge list resource.
 */

export type SecurityAgentSituationalKnowledgeListType =
  | typeof BITS_AI_ANALYST_SITUATIONAL_KNOWLEDGE_LIST
  | UnparsedObject;
export const BITS_AI_ANALYST_SITUATIONAL_KNOWLEDGE_LIST =
  "bits-ai-analyst-situational-knowledge-list";
