/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityWafCustomRuleConditionInputAddress } from "./ApplicationSecurityWafCustomRuleConditionInputAddress";
import { ApplicationSecurityWafCustomRuleOutputAttributeValue } from "./ApplicationSecurityWafCustomRuleOutputAttributeValue";
import { ApplicationSecurityWafCustomRuleTransformer } from "./ApplicationSecurityWafCustomRuleTransformer";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An attribute added to the trace, set either to a literal `value` or to the request data at `address`.
 */
export class ApplicationSecurityWafCustomRuleOutputAttribute {
  /**
   * Input from the request on which the condition should apply.
   */
  "address"?: ApplicationSecurityWafCustomRuleConditionInputAddress;
  /**
   * The path to a specific value inside the request data.
   */
  "keyPath"?: Array<string>;
  /**
   * The attribute path in the trace, in dot notation.
   */
  "path": string;
  /**
   * The transformers applied to the request data. At most 10.
   */
  "transformers"?: Array<ApplicationSecurityWafCustomRuleTransformer>;
  /**
   * A literal value, string or number.
   */
  "value"?: ApplicationSecurityWafCustomRuleOutputAttributeValue;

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
    address: {
      baseName: "address",
      type: "ApplicationSecurityWafCustomRuleConditionInputAddress",
    },
    keyPath: {
      baseName: "key_path",
      type: "Array<string>",
    },
    path: {
      baseName: "path",
      type: "string",
      required: true,
    },
    transformers: {
      baseName: "transformers",
      type: "Array<ApplicationSecurityWafCustomRuleTransformer>",
    },
    value: {
      baseName: "value",
      type: "ApplicationSecurityWafCustomRuleOutputAttributeValue",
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
    return ApplicationSecurityWafCustomRuleOutputAttribute.attributeTypeMap;
  }

  public constructor() {}
}
