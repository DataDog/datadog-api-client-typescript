/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeStatus } from "./SecurityAgentProceduralKnowledgeStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a procedure to create, also called a playbook.
 */
export class SecurityAgentProceduralKnowledgeCreateAttributes {
  /**
   * The steps Bits Security Analyst follows, at most 30000 characters. NUL characters return `400`. Content that
   * another entry already has, including one awaiting review in Datadog, returns `409`.
   */
  "content": string;
  /**
   * The name of the procedure, at most 200 characters, unique in the organization. An empty name, or one with
   * leading or trailing whitespace, returns `400`. A name that another procedure has returns `409`.
   */
  "name": string;
  /**
   * The status of a procedure. Bits Security Analyst follows `enabled` procedures only. These operations only
   * ever return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them.
   */
  "status": SecurityAgentProceduralKnowledgeStatus;
  /**
   * The signal tags the procedure applies to, at most 20, each `key:value` or `key:*` of at most 60 characters.
   * Unlike situational tags, which are free-form and keep their case, procedure tags must be lowercase: a tag
   * with an uppercase letter returns `400`, including a non-ASCII one such as `É`, which the pattern does not
   * check. Tags with leading or trailing whitespace return `400`. Omit tags for a procedure that applies to
   * every investigation. At most 5 enabled procedures can have no tags: one more returns `409`.
   */
  "tags"?: Array<string>;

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
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "SecurityAgentProceduralKnowledgeStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    return SecurityAgentProceduralKnowledgeCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
