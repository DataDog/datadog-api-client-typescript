/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CSMThreatsAgentEventAttributes } from "./CSMThreatsAgentEventAttributes";
import { CSMThreatsAgentEventType } from "./CSMThreatsAgentEventType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A Workload Protection agent event.
 */
export class CSMThreatsAgentEvent {
  /**
   * JSON object containing all event attributes and their associated values.
   */
  "attributes"?: CSMThreatsAgentEventAttributes;
  /**
   * Unique ID of the event.
   */
  "id"?: string;
  /**
   * Type of the event.
   */
  "type"?: CSMThreatsAgentEventType;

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
      type: "CSMThreatsAgentEventAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "CSMThreatsAgentEventType",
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
    return CSMThreatsAgentEvent.attributeTypeMap;
  }

  public constructor() {}
}
