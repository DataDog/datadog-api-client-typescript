/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueState } from "./IssueState";
import { IssueStateChangeByAutoResolveUndetectedRecommendationsReason } from "./IssueStateChangeByAutoResolveUndetectedRecommendationsReason";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A resolution made by Error Tracking
 * because the recommendation behind the issue is no longer detected.
 */
export class IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes {
  /**
   * Timestamp of the state change.
   */
  "createdAt": Date;
  /**
   * State of the issue
   */
  "next": IssueState;
  /**
   * State of the issue
   */
  "previous": IssueState;
  /**
   * Why the issue state changed.
   */
  "reason": IssueStateChangeByAutoResolveUndetectedRecommendationsReason;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    next: {
      baseName: "next",
      type: "IssueState",
      required: true,
    },
    previous: {
      baseName: "previous",
      type: "IssueState",
      required: true,
    },
    reason: {
      baseName: "reason",
      type: "IssueStateChangeByAutoResolveUndetectedRecommendationsReason",
      required: true,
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
    return IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
