/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineFilter } from "./EventPipelineFilter";
import { EventPipelineProcessor } from "./EventPipelineProcessor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an event pipeline.
 */
export class EventPipelineAttributes {
  /**
   * A description of the pipeline.
   */
  "description": string;
  /**
   * Filter that selects the events a pipeline or category applies to.
   */
  "filter": EventPipelineFilter;
  /**
   * Whether or not the pipeline is enabled.
   */
  "isEnabled": boolean;
  /**
   * Whether the pipeline is a read-only integration pipeline managed by Datadog.
   * Read-only pipelines can be reordered, but updating or deleting them returns 403.
   */
  "isReadOnly": boolean;
  /**
   * Name of the pipeline.
   */
  "name": string;
  /**
   * Ordered list of processors in this pipeline. Processors run in the order listed.
   */
  "processors": Array<EventPipelineProcessor>;
  /**
   * A list of tags associated with the pipeline.
   */
  "tags": Array<string>;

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
      required: true,
    },
    filter: {
      baseName: "filter",
      type: "EventPipelineFilter",
      required: true,
    },
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
      required: true,
    },
    isReadOnly: {
      baseName: "is_read_only",
      type: "boolean",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    processors: {
      baseName: "processors",
      type: "Array<EventPipelineProcessor>",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    return EventPipelineAttributes.attributeTypeMap;
  }

  public constructor() {}
}
