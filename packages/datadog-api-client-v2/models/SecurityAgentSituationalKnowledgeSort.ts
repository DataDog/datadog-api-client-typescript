/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A sort field, prefixed with `-` for descending.
 */

export type SecurityAgentSituationalKnowledgeSort =
  | typeof MODIFIED_AT_ASCENDING
  | typeof MODIFIED_AT_DESCENDING
  | typeof EXPIRATION_TIME_ASCENDING
  | typeof EXPIRATION_TIME_DESCENDING
  | typeof STATUS_ASCENDING
  | typeof STATUS_DESCENDING
  | typeof AUTHOR_UUID_ASCENDING
  | typeof AUTHOR_UUID_DESCENDING
  | typeof TITLE_ASCENDING
  | typeof TITLE_DESCENDING
  | UnparsedObject;
export const MODIFIED_AT_ASCENDING = "modified_at";
export const MODIFIED_AT_DESCENDING = "-modified_at";
export const EXPIRATION_TIME_ASCENDING = "expiration_time";
export const EXPIRATION_TIME_DESCENDING = "-expiration_time";
export const STATUS_ASCENDING = "status";
export const STATUS_DESCENDING = "-status";
export const AUTHOR_UUID_ASCENDING = "author_uuid";
export const AUTHOR_UUID_DESCENDING = "-author_uuid";
export const TITLE_ASCENDING = "title";
export const TITLE_DESCENDING = "-title";
