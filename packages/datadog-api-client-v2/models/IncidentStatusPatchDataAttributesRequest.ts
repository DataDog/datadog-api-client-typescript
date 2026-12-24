/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentStatusColor } from "./IncidentStatusColor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for updating an incident status. Omitted attributes are left unchanged. A status's name and category cannot be changed.
 */
export class IncidentStatusPatchDataAttributesRequest {
  /**
   * The color used to display the status.
   */
  "color"?: IncidentStatusColor;
  /**
   * A description of the status.
   */
  "description"?: string;
  /**
   * Whether the status can be selected for incidents. The default status must stay enabled.
   */
  "enabled"?: boolean;
  /**
   * Set to `true` to make this the default status for its incident type. The previous default status becomes non-default. The default status cannot be unset directly.
   */
  "isDefault"?: boolean;
  /**
   * A decimal number, as a string, that sets the position of the status within its category. To move a status between two others, use a value between their ordinals.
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
    color: {
      baseName: "color",
      type: "IncidentStatusColor",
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
    return IncidentStatusPatchDataAttributesRequest.attributeTypeMap;
  }

  public constructor() {}
}
