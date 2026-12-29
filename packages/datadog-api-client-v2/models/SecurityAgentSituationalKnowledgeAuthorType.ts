/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Who saved this version: `bits` when Bits Security Analyst wrote the entry and no person has changed it since,
 * otherwise `user`.
 */

export type SecurityAgentSituationalKnowledgeAuthorType =
  | typeof USER
  | typeof BITS
  | UnparsedObject;
export const USER = "user";
export const BITS = "bits";
