/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineType } from "./EventPipelineType";
import { EventPipelineUpdateAttributes } from "./EventPipelineUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The event pipeline to update.
 */
export class EventPipelineUpdateData {
  /**
   * Attributes of the event pipeline. The update replaces the whole pipeline:
   * any omitted optional attribute is reset, and omitting `processors` removes every processor.
   */
  "attributes": EventPipelineUpdateAttributes;
  /**
   * The ID of the event pipeline. Must match the `pipeline_id` path parameter.
   */
  "id": string;
  /**
   * The type of the resource. The value should always be `event_pipeline`.
   */
  "type": EventPipelineType;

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
    attributes: {
      baseName: "attributes",
      type: "EventPipelineUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineType",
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
    return EventPipelineUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
