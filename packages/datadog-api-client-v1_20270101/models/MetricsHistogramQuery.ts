/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionMetricDataSource } from "./FormulaAndFunctionMetricDataSource";
import { FormulaSemanticMode } from "./FormulaSemanticMode";
import { HistogramMode } from "./HistogramMode";
import { WidgetAggregator } from "./WidgetAggregator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metrics query configuration for histogram requests.
 */
export class MetricsHistogramQuery {
  /**
   * Widget Aggregator.
   */
  "aggregator"?: WidgetAggregator;
  /**
   * Identifier of the BYOC (Bring Your Own Cloud) data plane to route this query to.
   * The value is a customer-defined data plane ID (e.g. `'dp-eu-central-1'`), sourced from
   * `GET /api/v2/byoc/dataplanes`. When undefined, the query is served by Datadog's default storage.
   */
  "byocCluster"?: string;
  /**
   * UUIDs of orgs to query, used when querying a different org than the one doing the querying (cross-org queries)
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Formula And Function Metric Data Source.
   */
  "dataSource": FormulaAndFunctionMetricDataSource;
  /**
   * Indicates which mode to use for a metrics histogram query
   * 'distribution_metric' - the underlying metric is a distribution-type metric, which are stored in the backend as sketches. This is used by our Distribution Metrics feature: https://docs.datadoghq.com/graphing/metrics/distributions/
   * 'pre_binned_metric' - the underlying metric is a count-type metric, whose values contain counts of data points, and the metric is tagged with information about the value boundaries for each histogram bin. This form is used by some OTel distribution metrics integrations, for example.
   */
  "histogramMode"?: HistogramMode;
  /**
   * Name of the query for use in formulas.
   */
  "name": string;
  /**
   * Query.
   */
  "query": string;
  /**
   * Semantic mode for metrics queries.
   * - `native`: Only include data matching the metric name specified in the query.
   * - `combined`: Include data for the named metric as well as equivalent metrics from other naming schemes (such as OpenTelemetry).
   */
  "semanticMode"?: FormulaSemanticMode;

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
    byocCluster: {
      baseName: "byoc_cluster",
      type: "string",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaAndFunctionMetricDataSource",
      required: true,
    },
    histogramMode: {
      baseName: "histogram_mode",
      type: "HistogramMode",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    semanticMode: {
      baseName: "semantic_mode",
      type: "FormulaSemanticMode",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MetricsHistogramQuery.attributeTypeMap;
  }

  public constructor() {}
}
