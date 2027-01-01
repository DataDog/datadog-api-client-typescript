/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmResourceStat } from "./ApmResourceStat";
import { FormulaApmResourceStatsQueryDataSource } from "./FormulaApmResourceStatsQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Apm Resource Stats Query.
 */
export class FormulaApmResourceStatsQuery {
  /**
   * Data source for the query.
   */
  "dataSource": FormulaApmResourceStatsQueryDataSource;
  /**
   * Environment name.
   */
  "env": string;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy": Array<string>;
  /**
   * Name.
   */
  "name": string;
  /**
   * Operation name.
   */
  "operationName": string;
  /**
   * Peer.service.
   */
  "peerService"?: string;
  /**
   * Primary tag name.
   */
  "primaryTagName"?: string;
  /**
   * Primary tag value.
   */
  "primaryTagValue"?: string;
  /**
   * Resource name.
   */
  "resourceName"?: string;
  /**
   * APM service name.
   */
  "service": string;
  /**
   * Apm Resource Stat.
   */
  "stat": ApmResourceStat;
  /**
   * Version.
   */
  "version"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dataSource: {
      baseName: "data_source",
      type: "FormulaApmResourceStatsQueryDataSource",
      required: true,
    },
    env: {
      baseName: "env",
      type: "string",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<string>",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    operationName: {
      baseName: "operation_name",
      type: "string",
      required: true,
    },
    peerService: {
      baseName: "peer.service",
      type: "string",
    },
    primaryTagName: {
      baseName: "primary_tag_name",
      type: "string",
    },
    primaryTagValue: {
      baseName: "primary_tag_value",
      type: "string",
    },
    resourceName: {
      baseName: "resource_name",
      type: "string",
    },
    service: {
      baseName: "service",
      type: "string",
      required: true,
    },
    stat: {
      baseName: "stat",
      type: "ApmResourceStat",
      required: true,
    },
    version: {
      baseName: "version",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaApmResourceStatsQuery.attributeTypeMap;
  }

  public constructor() {}
}
