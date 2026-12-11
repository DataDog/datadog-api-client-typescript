import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SecurityIaCCustomRuleRevisionData } from "./SecurityIaCCustomRuleRevisionData";
import { SecurityIaCCustomRuleRevisionsResponseMeta } from "./SecurityIaCCustomRuleRevisionsResponseMeta";

/**
 * A page of revisions of an IaC custom rule.
 */
export class SecurityIaCCustomRuleRevisionsResponse {
  /**
   * A list of revisions of an IaC custom rule, newest first.
   */
  "data": Array<SecurityIaCCustomRuleRevisionData>;
  /**
   * Information about the list of revisions.
   */
  "meta": SecurityIaCCustomRuleRevisionsResponseMeta;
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
      type: "Array<SecurityIaCCustomRuleRevisionData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityIaCCustomRuleRevisionsResponseMeta",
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
    return SecurityIaCCustomRuleRevisionsResponse.attributeTypeMap;
  }

  public constructor() {}
}
