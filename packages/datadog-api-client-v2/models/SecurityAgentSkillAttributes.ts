/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSkillStatus } from "./SecurityAgentSkillStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a skill, also called a playbook.
 */
export class SecurityAgentSkillAttributes {
  /**
   * The UUID of the user who saved this version.
   */
  "authorUuid": string;
  /**
   * The steps Bits Security Analyst follows.
   */
  "content": string;
  /**
   * When this version was saved.
   */
  "modifiedAt": Date;
  /**
   * The name of the skill, unique in the organization.
   */
  "name": string;
  /**
   * The status of a skill. Bits Security Analyst follows `enabled` skills only. These operations only
   * ever return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them.
   */
  "status": SecurityAgentSkillStatus;
  /**
   * The signal tags the skill applies to, as `key:value` or `key:*`, in lowercase. Empty when the skill
   * applies to every investigation.
   */
  "tags": Array<string>;
  /**
   * The version of the skill, incremented by each change.
   */
  "version": Int64;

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
    authorUuid: {
      baseName: "author_uuid",
      type: "string",
      required: true,
    },
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSkillStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    version: {
      baseName: "version",
      type: "number",
      required: true,
      format: "int64",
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
    return SecurityAgentSkillAttributes.attributeTypeMap;
  }

  public constructor() {}
}
