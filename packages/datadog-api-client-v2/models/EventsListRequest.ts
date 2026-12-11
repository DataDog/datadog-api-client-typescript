/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsQueryFilter } from "./EventsQueryFilter";
import { EventsQueryOptions } from "./EventsQueryOptions";
import { EventsRequestPage } from "./EventsRequestPage";
import { EventsSort } from "./EventsSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The object sent with the request to retrieve a list of events from your organization.
 */
export class EventsListRequest {
  /**
   * The search and filter query settings.
   */
  "filter"?: EventsQueryFilter;
  /**
   * The global query options that are used. Either provide a timezone or a time offset but not both,
   * otherwise the query fails.
   */
  "options"?: EventsQueryOptions;
  /**
   * Pagination settings.
   */
  "page"?: EventsRequestPage;
  /**
   * The sort parameters when querying events.
   * The default is `-timestamp` (newest first). With `timestamp`, results start at `filter.from`,
   * so one page may not reach the end of the time range.
   */
  "sort"?: EventsSort;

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
      type: "EventsQueryFilter",
    },
    options: {
      baseName: "options",
      type: "EventsQueryOptions",
    },
    page: {
      baseName: "page",
      type: "EventsRequestPage",
    },
    sort: {
      baseName: "sort",
      type: "EventsSort",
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
    return EventsListRequest.attributeTypeMap;
  }

  public constructor() {}
}
