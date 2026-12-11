import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateSort } from "./RecommendationsAggregateSort";

/**
 * A field to group recommendations by.
 */
export class RecommendationsAggregateGroupBy {
  /**
   * Field to group by: `@a.b` for an attribute or a bare name for a tag (for example, `team`). Group by
   * `@cloud_provider` along with `@resource_type`, because a resource type name isn't unique across
   * cloud providers.
   */
  "expression": string;
  /**
   * Maximum number of buckets of this field within each bucket of the fields before it. The product
   * of the limits of all fields can't exceed 10,000. With a monetary compute, the buckets are also
   * grouped by currency with a limit of 5 (6 when a field has `total`), so the product of the other
   * limits can't exceed 2,000 (1,666).
   */
  "limit"?: number;
  /**
   * The value to group recommendations under when they don't have the field. Can't be `__TOTAL__`,
   * which labels total buckets.
   */
  "missing"?: string;
  /**
   * Order of the buckets of one `group_by` field. Without a sort, buckets are ordered alphabetically, in
   * ascending order. A sort without `order` is descending.
   */
  "sort"?: RecommendationsAggregateSort;
  /**
   * If true, adds buckets with the value `__TOTAL__` for this field, holding the computes over all of
   * its values. With a timeseries compute, only the first `group_by` field can have `total`.
   */
  "total"?: boolean;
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
    expression: {
      baseName: "expression",
      type: "string",
      required: true,
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "int64",
    },
    missing: {
      baseName: "missing",
      type: "string",
    },
    sort: {
      baseName: "sort",
      type: "RecommendationsAggregateSort",
    },
    total: {
      baseName: "total",
      type: "boolean",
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
    return RecommendationsAggregateGroupBy.attributeTypeMap;
  }

  public constructor() {}
}
