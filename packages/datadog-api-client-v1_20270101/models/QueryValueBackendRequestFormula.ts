/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ComparisonRequest } from "./ComparisonRequest";
import { FormulaAndFunctionQueryDefinition } from "./FormulaAndFunctionQueryDefinition";
import { FormulaAndFunctionResponseFormatScalar } from "./FormulaAndFunctionResponseFormatScalar";
import { ScalarFormulaSort } from "./ScalarFormulaSort";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";
import { WidgetAggregator } from "./WidgetAggregator";
import { WidgetFormula } from "./WidgetFormula";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query Value Backend Request Formula.
 */
export class QueryValueBackendRequestFormula {
  /**
   * Widget Aggregator.
   */
  "aggregator"?: WidgetAggregator;
  /**
   * Comparison Request.
   */
  "comparison"?: ComparisonRequest;
  /**
   * Conditional formatting rules.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;
  /**
   * List of formulas that operate on queries.
   */
  "formulas"?: Array<WidgetFormula>;
  /**
   * Array of formula queries, used in the formulas request to run multiple queries before operating on their results
   */
  "queries": Array<FormulaAndFunctionQueryDefinition>;
  /**
   * Scalar response format discriminator.
   */
  "responseFormat": FormulaAndFunctionResponseFormatScalar;
  /**
   * Scalar Formula Sort.
   */
  "sort"?: ScalarFormulaSort;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    aggregator: {
      baseName: "aggregator",
      type: "WidgetAggregator",
    },
    comparison: {
      baseName: "comparison",
      type: "ComparisonRequest",
    },
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
    formulas: {
      baseName: "formulas",
      type: "Array<WidgetFormula>",
    },
    queries: {
      baseName: "queries",
      type: "Array<FormulaAndFunctionQueryDefinition>",
      required: true,
    },
    responseFormat: {
      baseName: "response_format",
      type: "FormulaAndFunctionResponseFormatScalar",
      required: true,
    },
    sort: {
      baseName: "sort",
      type: "ScalarFormulaSort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return QueryValueBackendRequestFormula.attributeTypeMap;
  }

  public constructor() {}
}
