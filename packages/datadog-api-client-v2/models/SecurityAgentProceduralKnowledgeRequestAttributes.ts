/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeStatus } from "./SecurityAgentProceduralKnowledgeStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The fields of a procedure to save.
 */
export class SecurityAgentProceduralKnowledgeRequestAttributes {
  /**
   * The steps Bits Security Analyst follows, at most 30000 Unicode code points. Must not be empty.
   */
  "content": string;
  /**
   * The name of the procedure, at most 200 bytes, unique in the organization. Must not be blank.
   */
  "name": string;
  /**
   * The status of a procedure. Bits Security Analyst follows `enabled` procedures only.
   */
  "status"?: SecurityAgentProceduralKnowledgeStatus;
  /**
   * The signal tags the procedure applies to, at most 20, each `key:value` or `key:*` of at most 60 bytes. Omit
   * them or send an empty list for a procedure that applies to every investigation. On update, omitted tags keep
   * their current value.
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
    return SecurityAgentProceduralKnowledgeRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
