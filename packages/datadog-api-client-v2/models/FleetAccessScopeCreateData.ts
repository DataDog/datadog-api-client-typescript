/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetAccessScopeCreateAttributes } from "./FleetAccessScopeCreateAttributes";
import { FleetAccessScopeType } from "./FleetAccessScopeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for creating an access scope.
 */
export class FleetAccessScopeCreateData {
  /**
   * Attributes for creating an access scope.
   */
  "attributes": FleetAccessScopeCreateAttributes;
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
      type: "FleetAccessScopeCreateAttributes",
      required: true,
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
    return FleetAccessScopeCreateData.attributeTypeMap;
  }

  public constructor() {}
}
