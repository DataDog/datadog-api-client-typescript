/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityWafExclusionFilterConditionOperator } from "./ApplicationSecurityWafExclusionFilterConditionOperator";
import { ApplicationSecurityWafExclusionFilterConditionParameters } from "./ApplicationSecurityWafExclusionFilterConditionParameters";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A condition on the request matched by the exclusion filter.
 */
export class ApplicationSecurityWafExclusionFilterCondition {
  /**
   * The operator used to match the condition inputs. Exclusion filter conditions only use `inputs`, `regex`, `list`, and `options`, so operators that need a value to compare against are not available.
   */
  "operator": ApplicationSecurityWafExclusionFilterConditionOperator;
  /**
   * The parameters of an exclusion filter condition.
   */
  "parameters": ApplicationSecurityWafExclusionFilterConditionParameters;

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
    operator: {
      baseName: "operator",
      type: "ApplicationSecurityWafExclusionFilterConditionOperator",
      required: true,
    },
    parameters: {
      baseName: "parameters",
      type: "ApplicationSecurityWafExclusionFilterConditionParameters",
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
    return ApplicationSecurityWafExclusionFilterCondition.attributeTypeMap;
  }

  public constructor() {}
}
