/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * An account affected by the issue.
 */
export class IssueImpactedAccount {
  /**
   * Number of the issue's error events for this account.
   */
  "errorCount": Int64;
  /**
   * Account ID, from the `account.id` attribute.
   */
  "id": string;
  /**
   * Account name from the errors or, if absent, from the Product Analytics account profile. Omitted when
   * unavailable.
   */
  "name"?: string;
  /**
   * IDs of the requested segments the account belongs to.
   */
  "segmentIds": Array<string>;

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
    errorCount: {
      baseName: "error_count",
      type: "number",
      required: true,
      format: "int64",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
    },
    segmentIds: {
      baseName: "segment_ids",
      type: "Array<string>",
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
    return IssueImpactedAccount.attributeTypeMap;
  }

  public constructor() {}
}
