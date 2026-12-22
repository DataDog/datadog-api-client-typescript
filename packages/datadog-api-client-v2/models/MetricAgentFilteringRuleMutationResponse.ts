/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricAgentFilteringRuleMutationResult } from "./MetricAgentFilteringRuleMutationResult";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Agent filtering rule mutation response.
 */
export class MetricAgentFilteringRuleMutationResponse {
  /**
   * Agent filtering rule mutation result.
   */
  "data": MetricAgentFilteringRuleMutationResult;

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
      type: "MetricAgentFilteringRuleMutationResult",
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
    return MetricAgentFilteringRuleMutationResponse.attributeTypeMap;
  }

  public constructor() {}
}
