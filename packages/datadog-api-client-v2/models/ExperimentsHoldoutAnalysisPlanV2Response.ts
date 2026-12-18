/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsHoldoutAnalysisPlanV2Data } from "./ExperimentsHoldoutAnalysisPlanV2Data";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing the effective analysis plan for a holdout.
 */
export class ExperimentsHoldoutAnalysisPlanV2Response {
  /**
   * Holdout analysis plan resource object.
   */
  "data": ExperimentsHoldoutAnalysisPlanV2Data;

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
      type: "ExperimentsHoldoutAnalysisPlanV2Data",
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
    return ExperimentsHoldoutAnalysisPlanV2Response.attributeTypeMap;
  }

  public constructor() {}
}
