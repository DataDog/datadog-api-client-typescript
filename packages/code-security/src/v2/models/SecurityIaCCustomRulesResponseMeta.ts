import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRulesResponseMetaPage } from "./SecurityIaCCustomRulesResponseMetaPage";

/**
 * Information about the list of rules.
 */
export class SecurityIaCCustomRulesResponseMeta {
  /**
   * Pagination information.
   */
  "page": SecurityIaCCustomRulesResponseMetaPage;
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
    page: {
      baseName: "page",
      type: "SecurityIaCCustomRulesResponseMetaPage",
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
    return SecurityIaCCustomRulesResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
