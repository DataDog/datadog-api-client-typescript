/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ProductAnalyticsElapsedTime } from "./ProductAnalyticsElapsedTime";
import { ProductAnalyticsJourneyFunnelStepGroup } from "./ProductAnalyticsJourneyFunnelStepGroup";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A single step of the funnel with its conversion counts and timings. The last step has no
 * `elapsed_time_to_next_step`, in the step and in its groups.
 */
export class ProductAnalyticsJourneyFunnelStep {
  /**
   * Elapsed time statistics (min/max/avg in milliseconds).
   */
  "elapsedTimeToNextStep"?: ProductAnalyticsElapsedTime;
  /**
   * Breakdown of this step by the requested group-by facets. The response omits this field when the query has
   * no group-by.
   */
  "groups"?: Array<ProductAnalyticsJourneyFunnelStepGroup>;
  /**
   * Label of the step, derived from the node alias.
   */
  "label": string;
  /**
   * The unit of `value`, such as `session`, `user` or `%`, depending on the compute metric.
   */
  "unit": string;
  /**
   * Value of the computed metric at this step.
   */
  "value": number;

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
    elapsedTimeToNextStep: {
      baseName: "elapsed_time_to_next_step",
      type: "ProductAnalyticsElapsedTime",
    },
    groups: {
      baseName: "groups",
      type: "Array<ProductAnalyticsJourneyFunnelStepGroup>",
    },
    label: {
      baseName: "label",
      type: "string",
      required: true,
    },
    unit: {
      baseName: "unit",
      type: "string",
      required: true,
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
      format: "double",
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
    return ProductAnalyticsJourneyFunnelStep.attributeTypeMap;
  }

  public constructor() {}
}
