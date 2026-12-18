/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsAnalysisPlanWriteV2RequestDataType } from "./ExperimentsAnalysisPlanWriteV2RequestDataType";
import { ExperimentsHoldoutAnalysisPlanV2Attributes } from "./ExperimentsHoldoutAnalysisPlanV2Attributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Holdout analysis plan update resource object.
 */
export class ExperimentsHoldoutAnalysisPlanV2RequestData {
  /**
   * Shared statistical analysis settings for both holdout phases.
   */
  "attributes": ExperimentsHoldoutAnalysisPlanV2Attributes;
  /**
   * UUID of the holdout. Must match `holdout_id` in the path.
   */
  "id": string;
  /**
   * Analysis plans resource type.
   */
  "type": ExperimentsAnalysisPlanWriteV2RequestDataType;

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
    attributes: {
      baseName: "attributes",
      type: "ExperimentsHoldoutAnalysisPlanV2Attributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "ExperimentsAnalysisPlanWriteV2RequestDataType",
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
    return ExperimentsHoldoutAnalysisPlanV2RequestData.attributeTypeMap;
  }

  public constructor() {}
}
