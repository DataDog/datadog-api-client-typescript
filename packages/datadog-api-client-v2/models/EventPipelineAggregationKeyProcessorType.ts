/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of aggregation key processor.
 */

export type EventPipelineAggregationKeyProcessorType =
  | typeof AGGREGATION_KEY_PROCESSOR
  | UnparsedObject;
export const AGGREGATION_KEY_PROCESSOR = "aggregation-key-processor";
