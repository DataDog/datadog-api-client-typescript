/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetAccessScopeType } from "./FleetAccessScopeType";
import { FleetAccessScopeUpdateAttributes } from "./FleetAccessScopeUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for updating an access scope.
 */
export class FleetAccessScopeUpdateData {
  /**
   * Attributes to update. Omitted attributes keep their current value.
   */
  "attributes": FleetAccessScopeUpdateAttributes;
  /**
   * The access scope ID. If provided, it must match the ID in the path.
   */
  "id"?: string;
  /**
   * The type of the access scope resource.
   */
  "type": FleetAccessScopeType;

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
      type: "FleetAccessScopeUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "FleetAccessScopeType",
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
    return FleetAccessScopeUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
