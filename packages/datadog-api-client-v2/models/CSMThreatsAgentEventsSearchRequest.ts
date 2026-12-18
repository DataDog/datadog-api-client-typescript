/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CSMThreatsAgentEventsQueryFilter } from "./CSMThreatsAgentEventsQueryFilter";
import { CSMThreatsAgentEventsQueryOptions } from "./CSMThreatsAgentEventsQueryOptions";
import { CSMThreatsAgentEventsQueryPageOptions } from "./CSMThreatsAgentEventsQueryPageOptions";
import { CSMThreatsAgentEventsSort } from "./CSMThreatsAgentEventsSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The request to search Workload Protection agent events.
 */
export class CSMThreatsAgentEventsSearchRequest {
  /**
   * Search and filter query settings.
   */
  "filter"?: CSMThreatsAgentEventsQueryFilter;
  /**
   * Global query options that are used during the query.
   */
  "options"?: CSMThreatsAgentEventsQueryOptions;
  /**
   * Paging attributes for listing agent events.
   */
  "page"?: CSMThreatsAgentEventsQueryPageOptions;
  /**
   * Sort order of the agent events.
   */
  "sort"?: CSMThreatsAgentEventsSort;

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
    filter: {
      baseName: "filter",
      type: "CSMThreatsAgentEventsQueryFilter",
    },
    options: {
      baseName: "options",
      type: "CSMThreatsAgentEventsQueryOptions",
    },
    page: {
      baseName: "page",
      type: "CSMThreatsAgentEventsQueryPageOptions",
    },
    sort: {
      baseName: "sort",
      type: "CSMThreatsAgentEventsSort",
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
    return CSMThreatsAgentEventsSearchRequest.attributeTypeMap;
  }

  public constructor() {}
}
