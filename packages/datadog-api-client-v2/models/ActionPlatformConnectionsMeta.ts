/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformIntegrationCount } from "./ActionPlatformIntegrationCount";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Connection list metadata. Counts are returned directly in metadata, without a page wrapper.
 */
export class ActionPlatformConnectionsMeta {
  /**
   * Counts by integration.
   */
  "integrationCounts": Array<ActionPlatformIntegrationCount> | null;
  /**
   * Total number of connections.
   */
  "total": Int64;
  /**
   * Number of filtered connections.
   */
  "totalFiltered": Int64;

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
    integrationCounts: {
      baseName: "integration_counts",
      type: "Array<ActionPlatformIntegrationCount>",
      required: true,
    },
    total: {
      baseName: "total",
      type: "number",
      required: true,
      format: "int64",
    },
    totalFiltered: {
      baseName: "total_filtered",
      type: "number",
      required: true,
      format: "int64",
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
    return ActionPlatformConnectionsMeta.attributeTypeMap;
  }

  public constructor() {}
}
