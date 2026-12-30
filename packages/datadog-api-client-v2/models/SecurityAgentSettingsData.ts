/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSettingsAttributes } from "./SecurityAgentSettingsAttributes";
import { SecurityAgentSettingsType } from "./SecurityAgentSettingsType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The Bits Security Analyst settings resource.
 */
export class SecurityAgentSettingsData {
  /**
   * The Bits Security Analyst settings of the organization.
   */
  "attributes": SecurityAgentSettingsAttributes;
  /**
   * The organization ID.
   */
  "id": string;
  /**
   * Type of the Bits Security Analyst settings resource.
   */
  "type": SecurityAgentSettingsType;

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
      type: "SecurityAgentSettingsAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentSettingsType",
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
    return SecurityAgentSettingsData.attributeTypeMap;
  }

  public constructor() {}
}
