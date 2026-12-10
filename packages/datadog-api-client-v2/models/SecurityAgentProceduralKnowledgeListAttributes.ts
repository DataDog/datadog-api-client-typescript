/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentProceduralKnowledgeEntry } from "./SecurityAgentProceduralKnowledgeEntry";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of the organization's procedures.
 */
export class SecurityAgentProceduralKnowledgeListAttributes {
  /**
   * The procedures.
   */
  "entries": Array<SecurityAgentProceduralKnowledgeEntry>;
  /**
   * The maximum length of a procedure's `content`, in Unicode code points.
   */
  "maxContentsLength": Int64;
  /**
   * The maximum length of a procedure's `name`, in bytes.
   */
  "maxNameLength": Int64;
  /**
   * The organization ID.
   */
  "orgId": Int64;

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
    entries: {
      baseName: "entries",
      type: "Array<SecurityAgentProceduralKnowledgeEntry>",
      required: true,
    },
    maxContentsLength: {
      baseName: "max_contents_length",
      type: "number",
      required: true,
      format: "int64",
    },
    maxNameLength: {
      baseName: "max_name_length",
      type: "number",
      required: true,
      format: "int64",
    },
    orgId: {
      baseName: "org_id",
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
    return SecurityAgentProceduralKnowledgeListAttributes.attributeTypeMap;
  }

  public constructor() {}
}
