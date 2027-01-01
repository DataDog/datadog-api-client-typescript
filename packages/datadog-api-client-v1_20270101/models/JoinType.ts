/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The join type (in SQL terms) to use. Inner will return a row only if both sides of the join have values, i.e. only when a match is found between base_attribute and augment_attribute. Left will return a row for every row of the base query, even when a corresponding row cannot be found in the augment query (if that happens, the fields from the augment query will all be null).
 */

export type JoinType = typeof LEFT | typeof INNER | UnparsedObject;
export const LEFT = "left";
export const INNER = "inner";
