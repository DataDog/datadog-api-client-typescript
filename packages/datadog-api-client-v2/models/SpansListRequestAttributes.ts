/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SpansListRequestPage } from "./SpansListRequestPage";
import { SpansQueryFilter } from "./SpansQueryFilter";
import { SpansQueryOptions } from "./SpansQueryOptions";
import { SpansSort } from "./SpansSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The object containing all the query parameters.
 */
export class SpansListRequestAttributes {
  /**
   * The search and filter query settings.
   */
  "filter"?: SpansQueryFilter;
  /**
   * Span fields to return, for example `error.message`, `http.*`, or `kube_cluster_name`. Each entry matches custom attribute
   * paths and tag keys, with or without a leading `@`, and `*` matches any run of characters.
   * Selecting a parent such as `error` or `http` returns its whole object.
   * The `custom`, `tags`, and `error` fields are filtered; top-level span fields such as IDs, `service`,
   * `resource_name`, `status`, and timestamps are always returned.
   * When omitted, all fields are returned. At most 100 entries of up to 256 characters each.
   */
  "includeFields"?: Array<string>;
  /**
   * Global query options that are used during the query.
   * Note: You should only supply timezone or time offset but not both otherwise the query will fail.
   */
  "options"?: SpansQueryOptions;
  /**
   * Paging attributes for listing spans.
   */
  "page"?: SpansListRequestPage;
  /**
   * Sort parameters when querying spans.
   * The default is `-timestamp` (newest first). With `timestamp`, results start at `filter.from`,
   * so one page may not reach the end of the time range.
   * Spans are ordered by their end time (`end_timestamp`), the same time that `filter.from`
   * and `filter.to` apply to.
   */
  "sort"?: SpansSort;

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
      type: "SpansQueryFilter",
    },
    includeFields: {
      baseName: "include_fields",
      type: "Array<string>",
    },
    options: {
      baseName: "options",
      type: "SpansQueryOptions",
    },
    page: {
      baseName: "page",
      type: "SpansListRequestPage",
    },
    sort: {
      baseName: "sort",
      type: "SpansSort",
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
    return SpansListRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
