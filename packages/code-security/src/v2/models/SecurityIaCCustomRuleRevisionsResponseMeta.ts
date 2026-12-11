import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRuleRevisionsResponseMetaPage } from "./SecurityIaCCustomRuleRevisionsResponseMetaPage";

/**
 * Information about the list of revisions.
 */
export class SecurityIaCCustomRuleRevisionsResponseMeta {
  /**
   * Pagination information.
   */
  "page": SecurityIaCCustomRuleRevisionsResponseMetaPage;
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
      type: "SecurityIaCCustomRuleRevisionsResponseMetaPage",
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
    return SecurityIaCCustomRuleRevisionsResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
