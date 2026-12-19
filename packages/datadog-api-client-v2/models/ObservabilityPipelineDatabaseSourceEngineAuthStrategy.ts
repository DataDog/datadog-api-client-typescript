/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The authentication strategy.
 * - `sql`: SQL Server authentication, with `User ID` and `Password` in the connection string.
 * - `entra_id`: Microsoft Entra ID authentication with `credential`. The connection string must not contain `User ID` or `Password`.
 */

export type ObservabilityPipelineDatabaseSourceEngineAuthStrategy =
  | typeof SQL
  | typeof ENTRA_ID
  | UnparsedObject;
export const SQL = "sql";
export const ENTRA_ID = "entra_id";
