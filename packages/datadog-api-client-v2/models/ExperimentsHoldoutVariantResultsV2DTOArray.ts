/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsExperimentResultsV2MetaDTO } from "./ExperimentsExperimentResultsV2MetaDTO";
import { ExperimentsHoldoutVariantResultsV2DTOData } from "./ExperimentsHoldoutVariantResultsV2DTOData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Per-variant results from the latest successful run for a holdout phase.
 */
export class ExperimentsHoldoutVariantResultsV2DTOArray {
  /**
   * Variant result resources for the selected holdout phase.
   */
  "data": Array<ExperimentsHoldoutVariantResultsV2DTOData>;
  /**
   * Selected experiment result run, its recorded EVSI forecast, and results freshness.
   */
  "meta"?: ExperimentsExperimentResultsV2MetaDTO;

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
      type: "Array<ExperimentsHoldoutVariantResultsV2DTOData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "ExperimentsExperimentResultsV2MetaDTO",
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
    return ExperimentsHoldoutVariantResultsV2DTOArray.attributeTypeMap;
  }

  public constructor() {}
}
