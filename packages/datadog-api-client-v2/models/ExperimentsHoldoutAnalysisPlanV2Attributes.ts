/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsAnalysisPlanV2DTODataAttributesConfidenceIntervalMethod } from "./ExperimentsAnalysisPlanV2DTODataAttributesConfidenceIntervalMethod";
import { ExperimentsAnalysisPlanWriteV2RequestDataAttributesBayesianPrior } from "./ExperimentsAnalysisPlanWriteV2RequestDataAttributesBayesianPrior";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Shared statistical analysis settings for both holdout phases.
 */
export class ExperimentsHoldoutAnalysisPlanV2Attributes {
  /**
   * Parameters of the prior distribution to use for Bayesian analysis.
   */
  "bayesianPrior"?: ExperimentsAnalysisPlanWriteV2RequestDataAttributesBayesianPrior;
  /**
   * Statistical method used to calculate the experiment results.
   */
  "confidenceIntervalMethod"?: ExperimentsAnalysisPlanV2DTODataAttributesConfidenceIntervalMethod;
  /**
   * Statistical confidence level, greater than 0.5 and less than 1.
   */
  "confidenceLevel"?: number;
  /**
   * Whether CUPED variance reduction is enabled.
   */
  "isCupedEnabled"?: boolean;
  /**
   * Whether preferential Bonferroni multiple testing correction is enabled.
   */
  "isMultipleTestingCorrectionEnabled"?: boolean;
  /**
   * Weight assigned to the primary metric for preferential Bonferroni correction, greater than 0 and less than 1.
   */
  "preferentialBonferroniPrimaryMetricWeight"?: number;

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
    bayesianPrior: {
      baseName: "bayesian_prior",
      type: "ExperimentsAnalysisPlanWriteV2RequestDataAttributesBayesianPrior",
    },
    confidenceIntervalMethod: {
      baseName: "confidence_interval_method",
      type: "ExperimentsAnalysisPlanV2DTODataAttributesConfidenceIntervalMethod",
    },
    confidenceLevel: {
      baseName: "confidence_level",
      type: "number",
      format: "double",
    },
    isCupedEnabled: {
      baseName: "is_cuped_enabled",
      type: "boolean",
    },
    isMultipleTestingCorrectionEnabled: {
      baseName: "is_multiple_testing_correction_enabled",
      type: "boolean",
    },
    preferentialBonferroniPrimaryMetricWeight: {
      baseName: "preferential_bonferroni_primary_metric_weight",
      type: "number",
      format: "double",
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
    return ExperimentsHoldoutAnalysisPlanV2Attributes.attributeTypeMap;
  }

  public constructor() {}
}
