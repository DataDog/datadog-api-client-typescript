/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for updating a comment.
 */
export class CaseUpdateCommentAttributes {
  /**
   * UUIDs of attachments to link to the comment. The attachments must already be uploaded to the work item. Attachments already linked to the comment are preserved.
   */
  "attachmentIds"?: Array<string>;
  /**
   * The updated comment message. Supports Markdown formatting. The maximum length is 20,000 characters.
   */
  "comment": string;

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
    attachmentIds: {
      baseName: "attachment_ids",
      type: "Array<string>",
    },
    comment: {
      baseName: "comment",
      type: "string",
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
    return CaseUpdateCommentAttributes.attributeTypeMap;
  }

  public constructor() {}
}
