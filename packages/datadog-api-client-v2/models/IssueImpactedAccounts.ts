/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueImpactedAccountsAttributes } from "./IssueImpactedAccountsAttributes";
import { IssueImpactedAccountsType } from "./IssueImpactedAccountsType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The accounts affected by an issue over the requested time window.
 */
export class IssueImpactedAccounts {
  /**
   * The accounts affected by the issue in the time window, from the errors' `account.id` attribute. Errors
   * without an account aren't counted.
   */
  "attributes": IssueImpactedAccountsAttributes;
  /**
   * Identifier of the issue.
   */
  "id": string;
  /**
   * Type of the object.
   */
  "type": IssueImpactedAccountsType;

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
    attributes: {
      baseName: "attributes",
      type: "IssueImpactedAccountsAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "IssueImpactedAccountsType",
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
    return IssueImpactedAccounts.attributeTypeMap;
  }

  public constructor() {}
}
