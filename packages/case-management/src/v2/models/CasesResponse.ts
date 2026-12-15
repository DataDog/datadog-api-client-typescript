import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { Case } from "./Case";
import { CaseIncludedUser } from "./CaseIncludedUser";
import { CasesResponseMeta } from "./CasesResponseMeta";

/**
 * Response with work items
 */
export class CasesResponse {
  /**
   * Work items response data
   */
  "data"?: Array<Case>;
  /**
   * Users referenced by the `assignee`, `created_by` and `modified_by` relationships of the work items, with their name, email and handle.
   */
  "included"?: Array<CaseIncludedUser>;
  /**
   * Work items response metadata
   */
  "meta"?: CasesResponseMeta;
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
      type: "Array<Case>",
    },
    included: {
      baseName: "included",
      type: "Array<CaseIncludedUser>",
    },
    meta: {
      baseName: "meta",
      type: "CasesResponseMeta",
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
    return CasesResponse.attributeTypeMap;
  }

  public constructor() {}
}
