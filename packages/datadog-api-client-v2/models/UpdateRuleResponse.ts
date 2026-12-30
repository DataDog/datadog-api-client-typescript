/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleResponseIncludedItem } from "./RuleResponseIncludedItem";
import { UpdateRuleResponseData } from "./UpdateRuleResponseData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The response from a rule update request.
 */
export class UpdateRuleResponse {
  /**
   * The data for a rule update response.
   */
  "data"?: UpdateRuleResponseData;
  /**
   * Resources related to the returned rules. On create and update, it holds the rule's `policy_scope` when the rule has one; a `ddsql` rule saved without a scope has none.
   * On list, it holds the resources requested with `include`.
   */
  "included"?: Array<RuleResponseIncludedItem>;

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
      type: "UpdateRuleResponseData",
    },
    included: {
      baseName: "included",
      type: "Array<RuleResponseIncludedItem>",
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
    return UpdateRuleResponse.attributeTypeMap;
  }

  public constructor() {}
}
