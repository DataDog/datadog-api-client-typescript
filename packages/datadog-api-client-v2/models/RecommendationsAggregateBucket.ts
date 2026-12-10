/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RecommendationsAggregateBucketValue } from "./RecommendationsAggregateBucketValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The computes of one group of recommendations.
 */
export class RecommendationsAggregateBucket {
  /**
   * The bucket's value for each `group_by` field, keyed by the `expression` as written in the request.
   */
  "by": { [key: string]: string };
  /**
   * The bucket's value for each compute, keyed by `output`. A compute with no value in the bucket is left
   * out.
   */
  "computes": { [key: string]: RecommendationsAggregateBucketValue };
  /**
   * ISO 4217 currency code of the bucket's monetary computes. Present only when the request has a
   * monetary compute. Empty for recommendations recorded without a currency. A `__TOTAL__` bucket
   * has the currency only when the other buckets have exactly one non-empty currency; with more,
   * it has none, and its monetary computes are left out.
   */
  "currency"?: string;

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
    by: {
      baseName: "by",
      type: "{ [key: string]: string; }",
      required: true,
    },
    computes: {
      baseName: "computes",
      type: "{ [key: string]: RecommendationsAggregateBucketValue; }",
      required: true,
    },
    currency: {
      baseName: "currency",
      type: "string",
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
    return RecommendationsAggregateBucket.attributeTypeMap;
  }

  public constructor() {}
}
