/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentIntegrationConnectionAttributes } from "./SecurityAgentIntegrationConnectionAttributes";
import { SecurityAgentIntegrationConnectionType } from "./SecurityAgentIntegrationConnectionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The connection that Bits Security Analyst uses for an external tool.
 */
export class SecurityAgentIntegrationConnectionData {
  /**
   * Attributes of an integration connection.
   */
  "attributes": SecurityAgentIntegrationConnectionAttributes;
  /**
   * The external tool. In a request, it must match the tool in the path.
   */
  "id": string;
  /**
   * Type of the integration connection resource.
   */
  "type": SecurityAgentIntegrationConnectionType;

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
      type: "SecurityAgentIntegrationConnectionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentIntegrationConnectionType",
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
    return SecurityAgentIntegrationConnectionData.attributeTypeMap;
  }

  public constructor() {}
}
