/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetSortAggregationEnum } from "./DatasetSortAggregationEnum";
import { EventsAggregator } from "./EventsAggregator";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The aggregation to use for sorting. Can be one of the EventsAggregation enum values or 'group' to sort on a grouping column
 */

export type DatasetSortAggregation =
  | DatasetSortAggregationEnum
  | EventsAggregator
  | UnparsedObject;
