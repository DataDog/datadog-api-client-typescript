/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeEntry } from "./SecurityAgentSituationalKnowledgeEntry";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a page of situational knowledge entries.
 */
export class SecurityAgentSituationalKnowledgeListAttributes {
  /**
   * The entries of the page.
   */
  "entries": Array<SecurityAgentSituationalKnowledgeEntry>;
  /**
   * The maximum length of an entry's `content`, in bytes.
   */
  "maxContentsLength": Int64;
  /**
   * The maximum length of an entry's `title`, in bytes.
   */
  "maxTitleLength": Int64;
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
      type: "Array<SecurityAgentSituationalKnowledgeEntry>",
      required: true,
    },
    maxContentsLength: {
      baseName: "max_contents_length",
      type: "number",
      required: true,
      format: "int64",
    },
    maxTitleLength: {
      baseName: "max_title_length",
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
    return SecurityAgentSituationalKnowledgeListAttributes.attributeTypeMap;
  }

  public constructor() {}
}
