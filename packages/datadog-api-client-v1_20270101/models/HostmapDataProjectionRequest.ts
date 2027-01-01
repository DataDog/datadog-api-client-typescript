/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataProjectionRequestType } from "./DataProjectionRequestType";
import { DatasetListQuery } from "./DatasetListQuery";
import { HostmapProjection } from "./HostmapProjection";
import { HostmapStyle } from "./HostmapStyle";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Requests shape for hostmap widgets backed by DDSQL published datasets,
 * mapping dataset columns to map dimensions via a projection.
 */
export class HostmapDataProjectionRequest {
  /**
   * Conditional formatting rules.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Whether to show nodes without group assignments.
   */
  "noGroupHosts"?: boolean;
  /**
   * Whether to show nodes without metric values.
   */
  "noMetricHosts"?: boolean;
  /**
   * Projection for the DDSQL host map request. Maps dataset columns to map dimensions: `node` identifies the entity, repeated `group` entries define the grouping hierarchy (outermost first), and `fill`/`size` drive the tile color and size.
   */
  "projection": HostmapProjection;
  /**
   * Query that lists the rows of a published dataset (a DDSQL query) without aggregation.
   */
  "query": DatasetListQuery;
  /**
   * Data projection request type discriminator.
   */
  "requestType": DataProjectionRequestType;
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
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    noGroupHosts: {
      baseName: "no_group_hosts",
      type: "boolean",
    },
    noMetricHosts: {
      baseName: "no_metric_hosts",
      type: "boolean",
    },
    projection: {
      baseName: "projection",
      type: "HostmapProjection",
      required: true,
    },
    query: {
      baseName: "query",
      type: "DatasetListQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "DataProjectionRequestType",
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
    return HostmapDataProjectionRequest.attributeTypeMap;
  }

  public constructor() {}
}
