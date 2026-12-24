/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AugmentedQueryJoinConditionAugmentAttributeNormalization } from "./AugmentedQueryJoinConditionAugmentAttributeNormalization";
import { JoinType } from "./JoinType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Join condition for an augmented dataset query.
 */
export class AugmentedQueryJoinCondition {
  /**
   * Augment attribute.
   */
  "augmentAttribute": string;
  /**
   * Augmented Query Join Condition Augment Attribute Normalization.
   */
  "augmentAttributeNormalization"?: AugmentedQueryJoinConditionAugmentAttributeNormalization;
  /**
   * Base attribute.
   */
  "baseAttribute": string;
  /**
   * Is negated.
   */
  "isNegated"?: boolean;
  /**
   * The join type (in SQL terms) to use. Inner will return a row only if both sides of the join have values, i.e. only when a match is found between base_attribute and augment_attribute. Left will return a row for every row of the base query, even when a corresponding row cannot be found in the augment query (if that happens, the fields from the augment query will all be null).
   */
  "joinType": JoinType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    augmentAttribute: {
      baseName: "augment_attribute",
      type: "string",
      required: true,
    },
    augmentAttributeNormalization: {
      baseName: "augment_attribute_normalization",
      type: "AugmentedQueryJoinConditionAugmentAttributeNormalization",
    },
    baseAttribute: {
      baseName: "base_attribute",
      type: "string",
      required: true,
    },
    isNegated: {
      baseName: "is_negated",
      type: "boolean",
    },
    joinType: {
      baseName: "join_type",
      type: "JoinType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AugmentedQueryJoinCondition.attributeTypeMap;
  }

  public constructor() {}
}
