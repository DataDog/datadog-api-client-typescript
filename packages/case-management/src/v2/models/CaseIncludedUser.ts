import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { CaseIncludedUserAttributes } from "./CaseIncludedUserAttributes";
import { UserResourceType } from "./UserResourceType";

/**
 * A user referenced by the `assignee`, `created_by` or `modified_by` relationships of a work item.
 */
export class CaseIncludedUser {
  /**
   * Attributes of a user referenced by a work item.
   */
  "attributes"?: CaseIncludedUserAttributes;
  /**
   * The UUID of the user.
   */
  "id": string;
  /**
   * User resource type.
   */
  "type": UserResourceType;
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
      type: "CaseIncludedUserAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "UserResourceType",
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
    return CaseIncludedUser.attributeTypeMap;
  }

  public constructor() {}
}
