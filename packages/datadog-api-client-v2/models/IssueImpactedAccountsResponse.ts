/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueImpactedAccounts } from "./IssueImpactedAccounts";
import { IssueImpactedMeta } from "./IssueImpactedMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing the accounts affected by an error tracking issue.
 */
export class IssueImpactedAccountsResponse {
  /**
   * The accounts affected by an issue over the requested time window.
   */
  "data": IssueImpactedAccounts;
  /**
   * Pagination metadata of the affected accounts or users.
   */
  "meta": IssueImpactedMeta;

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
    data: {
      baseName: "data",
      type: "IssueImpactedAccounts",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "IssueImpactedMeta",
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
    return IssueImpactedAccountsResponse.attributeTypeMap;
  }

  public constructor() {}
}
