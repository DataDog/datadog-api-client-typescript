/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineAggregationKeyProcessorType } from "./EventPipelineAggregationKeyProcessorType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Use the aggregation key processor to set the aggregation key of an event, which groups related events
 * together, from the values of up to five event attributes or tags.
 *
 * **Notes**:
 *
 * - The values of the sources are sorted, joined and hashed, so the order of the sources does not matter.
 * - When none of the sources has a value, the event is left unchanged.
 * - The event's source is added to the key unless `@evt.source_id` is one of the sources.
 * - Alert events are skipped.
 */
export class EventPipelineAggregationKeyProcessor {
  /**
   * Whether or not the processor is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Name of the processor.
   */
  "name"?: string;
  /**
   * If `true`, replaces an aggregation key the event already has.
   * If `false`, leaves events that already have an aggregation key unchanged.
   */
  "overwriteExisting"?: boolean;
  /**
   * Event attributes and tags whose values are hashed into the aggregation key.
   * Prefix a value with `@` to use an event attribute (for example `@check.name`);
   * any other value is a tag key (for example `host`). Between 1 and 5 sources are accepted.
   */
  "sources": Array<string>;
  /**
   * Type of aggregation key processor.
   */
  "type": EventPipelineAggregationKeyProcessorType;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    overwriteExisting: {
      baseName: "overwrite_existing",
      type: "boolean",
    },
    sources: {
      baseName: "sources",
      type: "Array<string>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineAggregationKeyProcessorType",
      required: true,
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EventPipelineAggregationKeyProcessor.attributeTypeMap;
  }

  public constructor() {}
}
