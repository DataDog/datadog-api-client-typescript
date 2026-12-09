/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceCreateAttributes } from "./SecurityAgentGuidanceCreateAttributes";
import { SecurityAgentGuidanceType } from "./SecurityAgentGuidanceType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request data for creating a guidance entry.
 */
export class SecurityAgentGuidanceCreateData {
  /**
   * Attributes for creating a guidance entry.
   */
  "attributes": SecurityAgentGuidanceCreateAttributes;
  /**
   * Resource type for Bits Security Analyst guidance.
   */
  "type": SecurityAgentGuidanceType;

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
      type: "SecurityAgentGuidanceCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentGuidanceType",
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
    return SecurityAgentGuidanceCreateData.attributeTypeMap;
  }

  public constructor() {}
}
