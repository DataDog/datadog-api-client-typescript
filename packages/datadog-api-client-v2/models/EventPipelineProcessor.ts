/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineAggregationKeyProcessor } from "./EventPipelineAggregationKeyProcessor";
import { EventPipelineArithmeticProcessor } from "./EventPipelineArithmeticProcessor";
import { EventPipelineAttributeRemapper } from "./EventPipelineAttributeRemapper";
import { EventPipelineCategoryProcessor } from "./EventPipelineCategoryProcessor";
import { EventPipelineDateRemapper } from "./EventPipelineDateRemapper";
import { EventPipelineGrokParser } from "./EventPipelineGrokParser";
import { EventPipelineLookupProcessor } from "./EventPipelineLookupProcessor";
import { EventPipelineReferenceTableLookupProcessor } from "./EventPipelineReferenceTableLookupProcessor";
import { EventPipelineServiceRemapper } from "./EventPipelineServiceRemapper";
import { EventPipelineStatusRemapper } from "./EventPipelineStatusRemapper";
import { EventPipelineStringBuilderProcessor } from "./EventPipelineStringBuilderProcessor";
import { EventPipelineVrlProcessor } from "./EventPipelineVrlProcessor";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Definition of an event processor. The `type` property identifies the processor.
 * The two lookup processor variants share the `lookup-processor` type and differ by
 * their required `lookup_table` or `lookup_enrichment_table` property.
 */

export type EventPipelineProcessor =
  | EventPipelineAggregationKeyProcessor
  | EventPipelineArithmeticProcessor
  | EventPipelineAttributeRemapper
  | EventPipelineCategoryProcessor
  | EventPipelineDateRemapper
  | EventPipelineGrokParser
  | EventPipelineLookupProcessor
  | EventPipelineReferenceTableLookupProcessor
  | EventPipelineServiceRemapper
  | EventPipelineStatusRemapper
  | EventPipelineStringBuilderProcessor
  | EventPipelineVrlProcessor
  | UnparsedObject;
