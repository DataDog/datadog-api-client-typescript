/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentActionConnectionAttributes } from "./SecurityAgentActionConnectionAttributes";
import { SecurityAgentActionConnectionType } from "./SecurityAgentActionConnectionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * External tool action connection binding resource object.
 */
export class SecurityAgentActionConnectionData {
  /**
   * Attributes of an external tool action connection binding.
   */
  "attributes": SecurityAgentActionConnectionAttributes;
  /**
   * External source identifier (for example, `urlscan`, `sentinelone`, or `crowdstrike`).
   */
  "id": string;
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
      type: "SecurityAgentActionConnectionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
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
    return SecurityAgentActionConnectionData.attributeTypeMap;
  }

  public constructor() {}
}
