/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapProjection } from "./CustomTopologyMapProjection";
import { FormulaAndFunctionQueryDefinition } from "./FormulaAndFunctionQueryDefinition";
import { FormulaAndFunctionResponseFormatScalar } from "./FormulaAndFunctionResponseFormatScalar";
import { ScalarFormulaSort } from "./ScalarFormulaSort";
import { WidgetFormula } from "./WidgetFormula";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Product type for combining the data-specific part of a widget request with the widget-specific part
 */
export class CustomTopologyMapTileDefRequest {
  /**
   * List of formulas that operate on queries.
   */
  "formulas"?: Array<WidgetFormula>;
  /**
   * Mappings from results to nodes.
   *
   * A result is a table; each row feeds data to one node.
   *
   *     +-----------+
   *     | title     |
   *     | subtitle  |
   *     +-----------|
   *     | values[0] |
   *     | values[1] |
   *     | ...       |
   *     +-----------+
   *
   * Each 'dimension' of the projection is one of these slots in the node. (There
   * is also an 'id' dimension, to join nodes across requests.)
   *
   * Each 'column' is the data column that feeds it.
   */
  "projection": CustomTopologyMapProjection;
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
    formulas: {
      baseName: "formulas",
      type: "Array<WidgetFormula>",
    },
    projection: {
      baseName: "projection",
      type: "CustomTopologyMapProjection",
      required: true,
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
    return CustomTopologyMapTileDefRequest.attributeTypeMap;
  }

  public constructor() {}
}
