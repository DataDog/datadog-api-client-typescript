/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineFilter } from "./EventPipelineFilter";
import { EventPipelineProcessor } from "./EventPipelineProcessor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of the event pipeline. The update replaces the whole pipeline:
 * any omitted optional attribute is reset, and omitting `processors` removes every processor.
 */
export class EventPipelineUpdateAttributes {
  /**
   * A description of the pipeline. At most 35,000 characters.
   */
  "description"?: string;
  /**
   * Filter that selects the events a pipeline or category applies to.
   */
  "filter"?: EventPipelineFilter;
  /**
   * Whether or not the pipeline is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Name of the pipeline. At most 150 characters.
   */
  "name": string;
  /**
   * Ordered list of processors in this pipeline. Processors run in the order listed.
   */
  "processors"?: Array<EventPipelineProcessor>;
  /**
   * A list of tags associated with the pipeline.
   */
  "tags"?: Array<string>;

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
    description: {
      baseName: "description",
      type: "string",
    },
    filter: {
      baseName: "filter",
      type: "EventPipelineFilter",
    },
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    processors: {
      baseName: "processors",
      type: "Array<EventPipelineProcessor>",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    return EventPipelineUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
