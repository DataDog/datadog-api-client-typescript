/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentActionConnectionType } from "./SecurityAgentActionConnectionType";
import { SecurityAgentActionConnectionUpdateAttributes } from "./SecurityAgentActionConnectionUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request data object for setting an action connection binding.
 */
export class SecurityAgentActionConnectionUpdateData {
  /**
   * Attributes for setting an external tool action connection binding.
   */
  "attributes": SecurityAgentActionConnectionUpdateAttributes;
  /**
   * Resource type for an external tool action connection binding.
   */
  "type": SecurityAgentActionConnectionType;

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
      type: "SecurityAgentActionConnectionUpdateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentActionConnectionType",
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
    return SecurityAgentActionConnectionUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
