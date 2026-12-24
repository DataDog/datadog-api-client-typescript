/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Data source for indexed list stream queries.
 */

export type IndexedListStreamDataSource =
  | typeof ERRORS_STREAM
  | typeof RECOMMENDATIONS_STREAM
  | typeof SECURITY_RUNTIME_STREAM
  | typeof DATABASE_RECOMMENDATIONS_STREAM
  | UnparsedObject;
export const ERRORS_STREAM = "errors_stream";
export const RECOMMENDATIONS_STREAM = "recommendations_stream";
export const SECURITY_RUNTIME_STREAM = "security_runtime_stream";
export const DATABASE_RECOMMENDATIONS_STREAM =
  "database_recommendations_stream";
