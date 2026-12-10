/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AWSManagedPolicyValidationResponseAttributes } from "./AWSManagedPolicyValidationResponseAttributes";
import { AWSManagedPolicyValidationType } from "./AWSManagedPolicyValidationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * AWS managed policy validation response data.
 */
export class AWSManagedPolicyValidationResponseData {
  /**
   * Attributes for an AWS managed policy validation response.
   */
  "attributes": AWSManagedPolicyValidationResponseAttributes;
  /**
   * AWS managed policy validation resource identifier.
   */
  "id": string;
  /**
   * AWS managed policy validation resource type.
   */
  "type": AWSManagedPolicyValidationType;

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
      type: "AWSManagedPolicyValidationResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "AWSManagedPolicyValidationType",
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
    return AWSManagedPolicyValidationResponseData.attributeTypeMap;
  }

  public constructor() {}
}
