/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmStatsQueryRowType } from "./ApmStatsQueryRowType";
import { QueryTableColumnRequest } from "./QueryTableColumnRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Apm Stats Query.
 */
export class ApmStatsQuery {
  /**
   * Columns to display.
   */
  "columns"?: Array<QueryTableColumnRequest>;
  /**
   * Environment name.
   */
  "env": string;
  /**
   * Name.
   */
  "name": string;
  /**
   * Primary tag.
   */
  "primaryTag": string;
  /**
   * Resource.
   */
  "resource"?: string;
  /**
   * Apm Stats Query Row Type.
   */
  "rowType": ApmStatsQueryRowType;
  /**
   * APM service name.
   */
  "service": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    columns: {
      baseName: "columns",
      type: "Array<QueryTableColumnRequest>",
    },
    env: {
      baseName: "env",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    primaryTag: {
      baseName: "primary_tag",
      type: "string",
      required: true,
    },
    resource: {
      baseName: "resource",
      type: "string",
    },
    rowType: {
      baseName: "row_type",
      type: "ApmStatsQueryRowType",
      required: true,
    },
    service: {
      baseName: "service",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ApmStatsQuery.attributeTypeMap;
  }

  public constructor() {}
}
