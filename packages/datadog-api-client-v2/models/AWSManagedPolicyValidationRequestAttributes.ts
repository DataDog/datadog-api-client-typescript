/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for an AWS managed policy validation request.
 */
export class AWSManagedPolicyValidationRequestAttributes {
  /**
   * Your AWS Account ID without dashes.
   */
  "accountId": string;
  /**
   * Name of the AWS managed IAM policy to check, without the ARN prefix. Include the policy's
   * path if it has one, for example `job-function/ViewOnlyAccess`.
   */
  "managedPolicyName": string;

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
    accountId: {
      baseName: "account_id",
      type: "string",
      required: true,
    },
    managedPolicyName: {
      baseName: "managed_policy_name",
      type: "string",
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
    return AWSManagedPolicyValidationRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
