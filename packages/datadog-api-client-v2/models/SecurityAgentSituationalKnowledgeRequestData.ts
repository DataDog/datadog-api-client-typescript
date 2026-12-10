/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeRequestAttributes } from "./SecurityAgentSituationalKnowledgeRequestAttributes";
import { SecurityAgentSituationalKnowledgeType } from "./SecurityAgentSituationalKnowledgeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data of a situational knowledge entry request.
 */
export class SecurityAgentSituationalKnowledgeRequestData {
  /**
   * The fields of a situational knowledge entry to save.
   */
  "attributes": SecurityAgentSituationalKnowledgeRequestAttributes;
  /**
   * Type of the situational knowledge entry resource.
   */
  "type": SecurityAgentSituationalKnowledgeType;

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
      type: "SecurityAgentSituationalKnowledgeRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentSituationalKnowledgeType",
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
    return SecurityAgentSituationalKnowledgeRequestData.attributeTypeMap;
  }

  public constructor() {}
}
