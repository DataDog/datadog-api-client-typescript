/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ProductAnalyticsResponseMetaStatus } from "./ProductAnalyticsResponseMetaStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metadata for a Sankey diagram response.
 */
export class ProductAnalyticsSankeyResponseMeta {
  /**
   * Present and `true` when the service sampled the sessions and scaled up the counts. Treat the counts as
   * estimates when it is set.
   */
  "autoSampled"?: boolean;
  /**
   * Unique identifier of the query.
   */
  "requestId"?: string;
  /**
   * The execution status of a Product Analytics query.
   */
  "status"?: ProductAnalyticsResponseMetaStatus;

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
    autoSampled: {
      baseName: "auto_sampled",
      type: "boolean",
    },
    requestId: {
      baseName: "request_id",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "ProductAnalyticsResponseMetaStatus",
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
    return ProductAnalyticsSankeyResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
