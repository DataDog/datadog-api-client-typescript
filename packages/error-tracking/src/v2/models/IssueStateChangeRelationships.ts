import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IssueStateChangeAuthorRelationship } from "./IssueStateChangeAuthorRelationship";

/**
 * Relationship between the state change and other resources.
 */
export class IssueStateChangeRelationships {
  /**
   * The user who changed the state. Its `user` resource is included when the caller has the `user_access_read`
   * permission and the user exists.
   * Absent when Error Tracking changed the state: `reason` says why.
   */
  "author"?: IssueStateChangeAuthorRelationship;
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
    author: {
      baseName: "author",
      type: "IssueStateChangeAuthorRelationship",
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
    return IssueStateChangeRelationships.attributeTypeMap;
  }

  public constructor() {}
}
