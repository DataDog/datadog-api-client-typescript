import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IssueStateChangeAttributes } from "./IssueStateChangeAttributes";
import { IssueStateChangeRelationships } from "./IssueStateChangeRelationships";
import { IssueStateChangeType } from "./IssueStateChangeType";

/**
 * A change in the issue's state.
 */
export class IssueStateChange {
  /**
   * Object containing the information of a state change. Its `reason` explains why the state changed and
   * determines which other attributes are present.
   */
  "attributes": IssueStateChangeAttributes;
  /**
   * State change identifier.
   */
  "id": string;
  /**
   * Relationship between the state change and other resources.
   */
  "relationships"?: IssueStateChangeRelationships;
  /**
   * Type of the object.
   */
  "type": IssueStateChangeType;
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
      type: "IssueStateChangeAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "IssueStateChangeRelationships",
    },
    type: {
      baseName: "type",
      type: "IssueStateChangeType",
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
    return IssueStateChange.attributeTypeMap;
  }

  public constructor() {}
}
