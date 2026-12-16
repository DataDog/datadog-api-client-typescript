/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSkillType } from "./SecurityAgentSkillType";
import { SecurityAgentSkillUpdateAttributes } from "./SecurityAgentSkillUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The skill to save.
 */
export class SecurityAgentSkillUpdateData {
  /**
   * Attributes that replace a skill, also called a playbook.
   */
  "attributes": SecurityAgentSkillUpdateAttributes;
  /**
   * The ID of the skill. It must match the ID in the path. A request without it returns `400`.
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
      type: "SecurityAgentSkillUpdateAttributes",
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
    return SecurityAgentSkillUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
