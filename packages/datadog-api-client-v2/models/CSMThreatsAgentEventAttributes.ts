/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * JSON object containing all event attributes and their associated values.
 */
export class CSMThreatsAgentEventAttributes {
  /**
   * JSON object of the agent event attributes, such as `evt`, `process`, and `agent`.
   * Attributes are nested by path: the facet `@evt.name` used in queries is returned as `attributes.evt.name`.
   */
  "attributes"?: { [key: string]: any };
  /**
   * Name of the service that generated the event.
   */
  "service"?: string;
  /**
   * Array of tags associated with the event.
   */
  "tags"?: Array<string>;
  /**
   * Timestamp of the event.
   */
  "timestamp"?: Date;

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
      type: "{ [key: string]: any; }",
    },
    service: {
      baseName: "service",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    timestamp: {
      baseName: "timestamp",
      type: "Date",
      format: "date-time",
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
    return CSMThreatsAgentEventAttributes.attributeTypeMap;
  }

  public constructor() {}
}
