/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OccurrenceFilter } from "./OccurrenceFilter";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Product Analytics Event Occurrence Query Search.
 */
export class ProductAnalyticsEventOccurrenceQuerySearch {
  /**
   * Occurrence Filter.
   */
  "occurrences": OccurrenceFilter;
  /**
   * Query.
   */
  "query": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    occurrences: {
      baseName: "occurrences",
      type: "OccurrenceFilter",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ProductAnalyticsEventOccurrenceQuerySearch.attributeTypeMap;
  }

  public constructor() {}
}
