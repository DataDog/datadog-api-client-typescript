/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityIaCCustomRuleRevisionData } from "./SecurityIaCCustomRuleRevisionData";
import { SecurityIaCCustomRuleRevisionsResponseMeta } from "./SecurityIaCCustomRuleRevisionsResponseMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
