/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OIDCCloudAuthClaimMatcherCreate } from "./OIDCCloudAuthClaimMatcherCreate";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a Custom OIDC intake mapping.
 */
export class OIDCCloudAuthIntakeMappingCreateAttributes {
  /**
   * Workload capabilities enabled on the intake mapping. The only supported value is `par_enrollment`, which allows Private Action Runner enrollment through this mapping. Adding or removing it requires the `on_prem_runner_write` permission in addition to the permission to edit the mapping. If you omit this field when you create a mapping, no capabilities are enabled. The API rejects unknown and duplicate values.
   */
  "capabilities"?: Array<string>;
  /**
   * Claim conditions that a token must match. Every condition must match. Provide `claim_matchers`
   * or `identity_pattern`, but not both. You can omit this field when the provider's issuer or
   * `required_claims` already restrict tokens to your organization.
   */
  "claimMatchers"?: Array<OIDCCloudAuthClaimMatcherCreate>;
  /**
   * Legacy glob pattern matched against the provider identity claim, up to 500 UTF-8 bytes. Provide
   * `identity_pattern` or `claim_matchers`, but not both. Datadog recommends `claim_matchers`.
   */
  "identityPattern"?: string;
  /**
   * UUID of the registered Custom OIDC provider.
   */
  "providerId": string;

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
    capabilities: {
      baseName: "capabilities",
      type: "Array<string>",
    },
    claimMatchers: {
      baseName: "claim_matchers",
      type: "Array<OIDCCloudAuthClaimMatcherCreate>",
    },
    identityPattern: {
      baseName: "identity_pattern",
      type: "string",
    },
    providerId: {
      baseName: "provider_id",
      type: "string",
      required: true,
      format: "uuid",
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
    return OIDCCloudAuthIntakeMappingCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
