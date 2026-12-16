/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CostRecommendationDataAttributesDailyCost } from "./CostRecommendationDataAttributesDailyCost";
import { CostRecommendationDataAttributesPotentialDailySavings } from "./CostRecommendationDataAttributesPotentialDailySavings";
import { CostRecommendationExtraField } from "./CostRecommendationExtraField";
import { CostRecommendationWorkItem } from "./CostRecommendationWorkItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes describing a single cost recommendation.
 */
export class CostRecommendationDataAttributes {
  /**
   * Cloud provider of the resource, the same value as the `@cloud_provider` attribute.
   */
  "cloudProvider"?: string;
  /**
   * The parts of the recommendation's attributes selected by the request's `@` `projection` paths,
   * with the event's structure and JSON types: `custom.a.b` holds the attribute `@a.b`. Present only
   * when the request has `projection` and a path matched.
   */
  "custom"?: { [key: string]: any };
  /**
   * Current daily cost of the resource, the same amount as the `@daily_cost` attribute. Multiply by 30
   * for a monthly amount or by 365 for a yearly amount.
   */
  "dailyCost"?: CostRecommendationDataAttributesDailyCost;
  /**
   * Datadog resource key identifying the recommended resource.
   */
  "ddResourceKey"?: string;
  /**
   * Effort to apply the recommendation (`low`, `medium`, or `high`), the same value as the `@effort`
   * attribute. Sort by `@effort_ordinal` to order by effort.
   */
  "effort"?: string;
  /**
   * Selected recommendation fields. Omitted when no requested fields match.
   * Deprecated: use `projection` and the `custom` attribute instead.
   */
  "extraFields"?: Array<CostRecommendationExtraField>;
  /**
   * Estimated daily savings if the recommendation is applied, the same amount as the
   * `@potential_daily_savings` attribute. Multiply by 30 for a monthly amount or by 365 for a yearly
   * amount. For the amount in the currency of the cloud bill, add
   * `@potential_daily_savings_details.bill.*` to the search `projection`.
   */
  "potentialDailySavings"?: CostRecommendationDataAttributesPotentialDailySavings;
  /**
   * The kind of recommendation (for example, `terminate` or `rightsize`).
   */
  "recommendationType"?: string;
  /**
   * ID of the recommender that produced the recommendation (for example,
   * `aws_ec2_instance_downsize`).
   */
  "recommenderId"?: string;
  /**
   * Cloud provider identifier of the resource.
   */
  "resourceId"?: string;
  /**
   * Resource type (for example, `aws_ec2_instance`).
   */
  "resourceType"?: string;
  /**
   * Risk of applying the recommendation (`low`, `medium`, or `high`), the same value as the `@risk`
   * attribute. Sort by `@risk_ordinal` to order by risk.
   */
  "risk"?: string;
  /**
   * Status of the recommendation (for example, `Open`, `In Progress`, `Completed`, or `Dismissed`).
   * When the time range holds only the latest generation, this is the live status, including
   * dismissals and work item changes made in the last few minutes; the `@status` attribute can lag
   * behind it by up to about 3 minutes. Otherwise, for any range that includes an older generation
   * (even one alone), it is the status stored with the row, the same value as `@status`.
   */
  "status"?: string;
  /**
   * The tags selected by the request's bare `projection` paths, by tag key: `tag.env` holds the values
   * of the tag `env`. Present only when the request has `projection` and a tag matched.
   */
  "tag"?: { [key: string]: Array<string> };
  /**
   * Tags attached to the recommended resource.
   */
  "tags"?: Array<string>;
  /**
   * Time of the generation this row comes from. Recommendations are generated once a day, so a
   * request over several days returns one row per recommendation per generation.
   */
  "timestamp"?: Date;
  /**
   * The Cloud Cost Management work item tracking the recommendation. Omitted when the recommendation
   * has no work item. Use its `key` with the Case Management API to read or update the work item.
   */
  "workItem"?: CostRecommendationWorkItem;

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
    cloudProvider: {
      baseName: "cloud_provider",
      type: "string",
    },
    custom: {
      baseName: "custom",
      type: "{ [key: string]: any; }",
    },
    dailyCost: {
      baseName: "daily_cost",
      type: "CostRecommendationDataAttributesDailyCost",
    },
    ddResourceKey: {
      baseName: "dd_resource_key",
      type: "string",
    },
    effort: {
      baseName: "effort",
      type: "string",
    },
    extraFields: {
      baseName: "extra_fields",
      type: "Array<CostRecommendationExtraField>",
    },
    potentialDailySavings: {
      baseName: "potential_daily_savings",
      type: "CostRecommendationDataAttributesPotentialDailySavings",
    },
    recommendationType: {
      baseName: "recommendation_type",
      type: "string",
    },
    recommenderId: {
      baseName: "recommender_id",
      type: "string",
    },
    resourceId: {
      baseName: "resource_id",
      type: "string",
    },
    resourceType: {
      baseName: "resource_type",
      type: "string",
    },
    risk: {
      baseName: "risk",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "string",
    },
    tag: {
      baseName: "tag",
      type: "{ [key: string]: Array<string>; }",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    timestamp: {
      baseName: "timestamp",
      type: "Date",
      format: "date-time",
    },
    workItem: {
      baseName: "work_item",
      type: "CostRecommendationWorkItem",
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
    return CostRecommendationDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
