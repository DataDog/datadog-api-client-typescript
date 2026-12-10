/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of the situational knowledge counts resource.
 */

export type SecurityAgentSituationalKnowledgeCountsType =
  | typeof BITS_AI_ANALYST_SITUATIONAL_KNOWLEDGE_COUNTS
  | UnparsedObject;
export const BITS_AI_ANALYST_SITUATIONAL_KNOWLEDGE_COUNTS =
  "bits-ai-analyst-situational-knowledge-counts";
