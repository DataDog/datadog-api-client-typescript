/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How the suggestion was generated. A `static` suggestion comes from a predefined set.
 * A `dynamic` suggestion is based on the application's RUM data.
 * An `edit` suggestion recommends changing the retention rate of an existing filter when one is available.
 */

export type RUMRetentionFilterSuggestionSource =
  | typeof STATIC
  | typeof DYNAMIC
  | typeof EDIT
  | UnparsedObject;
export const STATIC = "static";
export const DYNAMIC = "dynamic";
export const EDIT = "edit";
