/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ListAugmentedQuery } from "./ListAugmentedQuery";
import { ListFilteredQuery } from "./ListFilteredQuery";
import { ListSegmentQuery } from "./ListSegmentQuery";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The set of composite queries that can be used in the list query API
 * These query types do not define aggregations over the data
 */

export type ListCompositeQuery =
  | ListFilteredQuery
  | ListAugmentedQuery
  | ListSegmentQuery
  | UnparsedObject;
