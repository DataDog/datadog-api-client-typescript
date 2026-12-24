/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HostmapGroupBy } from "./HostmapGroupBy";
import { HostmapInfrastructureRequestRequestType } from "./HostmapInfrastructureRequestRequestType";
import { HostmapNodeType } from "./HostmapNodeType";
import { HostmapScalarFormulaRequest } from "./HostmapScalarFormulaRequest";
import { HostmapStyle } from "./HostmapStyle";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request definition for infrastructure-backed host map widgets supporting entity filtering, hierarchical grouping, and scalar metrics.
 */
export class HostmapInfrastructureRequest {
  /**
   * Request definition for infrastructure-backed host map widgets supporting entity filtering, hierarchical grouping, and scalar metrics.
   */
  "child"?: HostmapInfrastructureRequest;
  /**
   * Conditional formatting rules.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;
  /**
   * Additional requests on related datasources that are joined to the entity.
   * These provide additional data used to define dimensions of the map, like the color.
   */
  "enrichments": Array<HostmapScalarFormulaRequest>;
  /**
   * Filter string to apply to infrastructure entities (for example, `env:prod` or `cloud_provider:aws`).
   */
  "filter"?: string;
  /**
   * Determines how nodes are organized in the map.
   * The hierarchy of grouping is implied by the ordering in the array.
   */
  "groupBy"?: Array<HostmapGroupBy>;
  /**
   * Whether to show nodes without group assignments.
   */
  "noGroupHosts"?: boolean;
  /**
   * Whether to show nodes without metric values.
   */
  "noMetricHosts"?: boolean;
  /**
   * Hostmap Node Type.
   */
  "nodeType": HostmapNodeType;
  /**
   * Request type discriminator.
   */
  "requestType": HostmapInfrastructureRequestRequestType;
  /**
   * Deprecated - Style applied to the legacy metric-based host map widget.
   */
  "style"?: HostmapStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    child: {
      baseName: "child",
      type: "HostmapInfrastructureRequest",
    },
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
    enrichments: {
      baseName: "enrichments",
      type: "Array<HostmapScalarFormulaRequest>",
      required: true,
    },
    filter: {
      baseName: "filter",
      type: "string",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<HostmapGroupBy>",
    },
    noGroupHosts: {
      baseName: "no_group_hosts",
      type: "boolean",
    },
    noMetricHosts: {
      baseName: "no_metric_hosts",
      type: "boolean",
    },
    nodeType: {
      baseName: "node_type",
      type: "HostmapNodeType",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "HostmapInfrastructureRequestRequestType",
      required: true,
    },
    style: {
      baseName: "style",
      type: "HostmapStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return HostmapInfrastructureRequest.attributeTypeMap;
  }

  public constructor() {}
}
