/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayBudgetInitialRelation } from "./AiGatewayBudgetInitialRelation";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Initial View or Edit grants for a budget or template.
 */
export class AiGatewayBudgetInitialBinding {
  /**
   * Restriction policy principals receiving this access, formatted as `type:uuid`.
   * Supported types are `user`, `team`, `role`, and `org`; `user` also accepts service account IDs.
   * Principals must belong to the caller's organization and may appear only once across all bindings.
   * The restriction-policy service validates principals and enforces the organization's total principal limit.
   */
  "principals": Array<string>;
  /**
   * View or Edit access granted to restriction policy principals.
   */
  "relation": AiGatewayBudgetInitialRelation;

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
    principals: {
      baseName: "principals",
      type: "Array<string>",
      required: true,
    },
    relation: {
      baseName: "relation",
      type: "AiGatewayBudgetInitialRelation",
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
    return AiGatewayBudgetInitialBinding.attributeTypeMap;
  }

  public constructor() {}
}
