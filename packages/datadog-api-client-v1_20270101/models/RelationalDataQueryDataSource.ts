/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Table source type to query: `reference_table` for customer-managed reference tables, or `managed_resource` for Datadog-managed resource tables.
 */

export type RelationalDataQueryDataSource =
  | typeof REFERENCE_TABLE
  | typeof MANAGED_RESOURCE
  | UnparsedObject;
export const REFERENCE_TABLE = "reference_table";
export const MANAGED_RESOURCE = "managed_resource";
