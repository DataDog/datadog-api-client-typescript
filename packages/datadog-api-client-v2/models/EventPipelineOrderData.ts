/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineOrderAttributes } from "./EventPipelineOrderAttributes";
import { EventPipelineOrderType } from "./EventPipelineOrderType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The event pipeline order of the organization.
 */
export class EventPipelineOrderData {
  /**
   * Attributes of the event pipeline order.
   */
  "attributes": EventPipelineOrderAttributes;
  /**
   * The ID of the event pipeline order. There is one order per organization,
   * so the value is always `pipeline_order`.
   */
  "id": string;
  /**
   * The type of the resource. The value should always be `event_pipeline_order`.
   */
  "type": EventPipelineOrderType;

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
      type: "EventPipelineOrderAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineOrderType",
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
    return EventPipelineOrderData.attributeTypeMap;
  }

  public constructor() {}
}
