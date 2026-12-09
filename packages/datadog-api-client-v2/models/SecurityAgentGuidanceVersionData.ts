/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGuidanceVersionAttributes } from "./SecurityAgentGuidanceVersionAttributes";
import { SecurityAgentGuidanceVersionType } from "./SecurityAgentGuidanceVersionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A single guidance version entry.
 */
export class SecurityAgentGuidanceVersionData {
  /**
   * Attributes of a single guidance version.
   */
  "attributes": SecurityAgentGuidanceVersionAttributes;
  /**
   * Identifier for the version entry (`<guidance_id>:<version>`).
   */
  "id": string;
  /**
   * Resource type for a Bits Security Analyst guidance version.
   */
  "type": SecurityAgentGuidanceVersionType;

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
      type: "SecurityAgentGuidanceVersionAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentGuidanceVersionType",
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
    return SecurityAgentGuidanceVersionData.attributeTypeMap;
  }

  public constructor() {}
}
