/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentStatusCategory } from "./IncidentStatusCategory";
import { IncidentStatusColor } from "./IncidentStatusColor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating an incident status.
 */
export class IncidentStatusDataAttributesRequest {
  /**
   * The lifecycle category of the status. Incidents in a `live` status are ongoing; incidents in a `resolved` or `completed` status are no longer ongoing.
   */
  "category": IncidentStatusCategory;
  /**
   * The color used to display the status.
   */
  "color": IncidentStatusColor;
  /**
   * A description of the status.
   */
  "description"?: string;
  /**
   * Whether the status can be selected for incidents. Defaults to `true`.
   */
  "enabled"?: boolean;
  /**
   * Whether new incidents of this incident type start in this status. Setting this to `true` makes the previous default status non-default.
   */
  "isDefault"?: boolean;
  /**
   * The name of the status. Must be unique within the incident type.
   */
  "name": string;
  /**
   * A decimal number, as a string, that sets the position of the status within its category. If omitted, the status is placed after the existing statuses in its category.
   */
  "ordinal"?: string;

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
    category: {
      baseName: "category",
      type: "IncidentStatusCategory",
      required: true,
    },
    color: {
      baseName: "color",
      type: "IncidentStatusColor",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    isDefault: {
      baseName: "is_default",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    ordinal: {
      baseName: "ordinal",
      type: "string",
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
    return IncidentStatusDataAttributesRequest.attributeTypeMap;
  }

  public constructor() {}
}
