/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSkillAttributes } from "./SecurityAgentSkillAttributes";
import { SecurityAgentSkillType } from "./SecurityAgentSkillType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A skill, also called a playbook.
 */
export class SecurityAgentSkillData {
  /**
   * Attributes of a skill, also called a playbook.
   */
  "attributes": SecurityAgentSkillAttributes;
  /**
   * The ID of the skill.
   */
  "id": string;
  /**
   * Type of the skill resource.
   */
  "type": SecurityAgentSkillType;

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
      type: "SecurityAgentSkillAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentSkillType",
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
    return SecurityAgentSkillData.attributeTypeMap;
  }

  public constructor() {}
}
