/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A field to group entry counts by.
 */

export type SecurityAgentSituationalKnowledgeGroupBy =
  | typeof STATUS
  | typeof EXPIRED
  | typeof AUTHOR_UUID
  | UnparsedObject;
export const STATUS = "status";
export const EXPIRED = "expired";
export const AUTHOR_UUID = "author_uuid";
