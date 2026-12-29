/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * GCP Flex committed use discount details.
 */
export class CommitmentsGcpFlexCUDCommitment {
  /**
   * The unique identifier of the commitment.
   */
  "commitmentId": string;
  /**
   * The hourly committed spend for the commitment. Omitted when the metadata export is unavailable.
   */
  "committedSpendPerHour"?: number;
  /**
   * The SKU description of the commitment. Omitted when the metadata export is unavailable.
   */
  "description"?: string;
  /**
   * The expiration date of the commitment. Omitted when unknown.
   */
  "expirationDate"?: string;
  /**
   * The start date of the commitment. Omitted when unknown.
   */
  "startDate"?: string;
  /**
   * The commitment term in whole months. Omitted when the term is unknown.
   */
  "termLengthMonths"?: Int64;
  /**
   * The utilization percentage of the commitment, from 0 to 100.
   */
  "utilization"?: number;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    commitmentId: {
      baseName: "commitment_id",
      type: "string",
      required: true,
    },
    committedSpendPerHour: {
      baseName: "committed_spend_per_hour",
      type: "number",
      format: "double",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    expirationDate: {
      baseName: "expiration_date",
      type: "string",
    },
    startDate: {
      baseName: "start_date",
      type: "string",
    },
    termLengthMonths: {
      baseName: "term_length_months",
      type: "number",
      format: "int64",
    },
    utilization: {
      baseName: "utilization",
      type: "number",
      format: "double",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CommitmentsGcpFlexCUDCommitment.attributeTypeMap;
  }

  public constructor() {}
}
