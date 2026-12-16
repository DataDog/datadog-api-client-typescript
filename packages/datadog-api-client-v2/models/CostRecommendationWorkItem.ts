/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The Cloud Cost Management work item tracking the recommendation. Omitted when the recommendation
 * has no work item. Use its `key` with the Case Management API to read or update the work item.
 */
export class CostRecommendationWorkItem {
  /**
   * UUID of the work item's case. Required by the Case Management link-cases and watch APIs, which
   * do not accept the key.
   */
  "id": string;
  /**
   * Key of the work item (for example, `CCM-123`).
   */
  "key": string;
  /**
   * Status of the work item (for example, `Open`, `In Progress`, `Completed`, or `Dismissed`). It
   * follows the same live rules as the recommendation's `status`.
   */
  "status": string;
  /**
   * Time the work item was last updated. Omitted when unknown.
   */
  "updatedAt"?: Date;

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
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    key: {
      baseName: "key",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "string",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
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
    return CostRecommendationWorkItem.attributeTypeMap;
  }

  public constructor() {}
}
