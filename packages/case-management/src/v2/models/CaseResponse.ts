import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { Case } from "./Case";
import { CaseIncludedUser } from "./CaseIncludedUser";

/**
 * Work item response
 */
export class CaseResponse {
  /**
   * A work item
   */
  "data"?: Case;
  /**
   * Users referenced by the `assignee`, `created_by` and `modified_by` relationships of the work item, with their name, email and handle.
   */
  "included"?: Array<CaseIncludedUser>;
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
    data: {
      baseName: "data",
      type: "Case",
    },
    included: {
      baseName: "included",
      type: "Array<CaseIncludedUser>",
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
    return CaseResponse.attributeTypeMap;
  }

  public constructor() {}
}
