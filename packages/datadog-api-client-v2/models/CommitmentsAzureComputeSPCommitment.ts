/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CommitmentsAzureSPStatus } from "./CommitmentsAzureSPStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Azure Compute Savings Plan commitment details.
 */
export class CommitmentsAzureComputeSPCommitment {
  /**
   * The display name of the Azure Savings Plan.
   */
  "benefitName": string;
  /**
   * The unique identifier of the Savings Plan.
   */
  "commitmentId": string;
  /**
   * The hourly committed spend for the Savings Plan.
   */
  "committedSpendPerHour"?: number;
  /**
   * The expiration date of the commitment.
   */
  "expirationDate"?: string;
  /**
   * The Azure Savings Plan type, `Compute` or `Database`, based on the product order name. Omitted when
   * the type can't be classified.
   */
  "savingsPlanType"?: string;
  /**
   * The start date of the commitment.
   */
  "startDate"?: string;
  /**
   * Status of an Azure Savings Plan.
   */
  "status": CommitmentsAzureSPStatus;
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
    benefitName: {
      baseName: "benefit_name",
      type: "string",
      required: true,
    },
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
    expirationDate: {
      baseName: "expiration_date",
      type: "string",
    },
    savingsPlanType: {
      baseName: "savings_plan_type",
      type: "string",
    },
    startDate: {
      baseName: "start_date",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "CommitmentsAzureSPStatus",
      required: true,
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
    return CommitmentsAzureComputeSPCommitment.attributeTypeMap;
  }

  public constructor() {}
}
