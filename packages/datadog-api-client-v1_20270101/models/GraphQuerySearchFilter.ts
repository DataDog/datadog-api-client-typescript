/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { Comparator } from "./Comparator";
import { GraphTarget } from "./GraphTarget";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Graph Query Search Filter.
 */
export class GraphQuerySearchFilter {
  /**
   * Can be fake facet name, e.g. _dd.e2e_duration_ms
   */
  "name": string;
  /**
   * Comparator.
   */
  "operator": Comparator;
  /**
   * Targets either a specific step or a path between steps in a funnel analysis for FormulaGraphQuery `compute` or `group_by`.
   *
   * Use this for flexible queries that focus on either individual steps or transitions between them in the graph.
   */
  "target"?: GraphTarget;
  /**
   * Target or threshold value.
   */
  "value": number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    operator: {
      baseName: "operator",
      type: "Comparator",
      required: true,
    },
    target: {
      baseName: "target",
      type: "GraphTarget",
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GraphQuerySearchFilter.attributeTypeMap;
  }

  public constructor() {}
}
