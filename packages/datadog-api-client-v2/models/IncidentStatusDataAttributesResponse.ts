/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentStatusCategory } from "./IncidentStatusCategory";
import { IncidentStatusColor } from "./IncidentStatusColor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an incident status.
 */
export class IncidentStatusDataAttributesResponse {
  /**
   * Timestamp when the status was deleted. Only set on deleted statuses.
   */
  "archivedAt"?: Date;
  /**
   * The lifecycle category of the status. Incidents in a `live` status are ongoing; incidents in a `resolved` or `completed` status are no longer ongoing.
   */
  "category": IncidentStatusCategory;
  /**
   * The color used to display the status.
   */
  "color": IncidentStatusColor;
  /**
   * Timestamp when the status was created.
   */
  "createdAt": Date;
  /**
   * A description of the status.
   */
  "description"?: string;
  /**
   * The display name of the status, derived from the name.
   */
  "displayName": string;
  /**
   * Whether the status can be selected for incidents.
   */
  "enabled": boolean;
  /**
   * Whether new incidents of this incident type start in this status.
   */
  "isDefault": boolean;
  /**
   * Timestamp when the status was last modified.
   */
  "modifiedAt": Date;
  /**
   * The name of the status. Unique within an incident type.
   */
  "name": string;
  /**
   * A decimal number, as a string, that sets the position of the status within its category. Statuses are sorted by ascending ordinal.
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
    archivedAt: {
      baseName: "archived_at",
      type: "Date",
      format: "date-time",
    },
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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    displayName: {
      baseName: "display_name",
      type: "string",
      required: true,
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    isDefault: {
      baseName: "is_default",
      type: "boolean",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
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
    return IncidentStatusDataAttributesResponse.attributeTypeMap;
  }

  public constructor() {}
}
