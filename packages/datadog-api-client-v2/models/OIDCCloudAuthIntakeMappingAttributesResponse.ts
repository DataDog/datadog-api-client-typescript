/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OIDCCloudAuthClaimMatcher } from "./OIDCCloudAuthClaimMatcher";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Stored Custom OIDC intake mapping attributes.
 */
export class OIDCCloudAuthIntakeMappingAttributesResponse {
  /**
   * Workload capabilities enabled on the intake mapping. Supported values are `par_enrollment` (Private Action Runner enrollment; adding or removing it requires the `on_prem_runner_write` permission in addition to the permission to edit the mapping) and `remote_config` (ordinary Agent Remote Configuration, distinct from Remote Configuration Secrets; adding or removing it requires the permission to edit the mapping only). Private Action Runner requires Remote Configuration, so include `remote_config` when enabling `par_enrollment`. Removing a capability stops new workload token issuance for that capability once observed, while already-issued workload tokens for that capability remain valid until expiry (up to 5 minutes). If you omit this field when you create a mapping, no capabilities are enabled. The API rejects unknown and duplicate values.
   */
  "capabilities"?: Array<string>;
  /**
   * Claim conditions that a token must match. A mapping uses either `claim_matchers` or `identity_pattern`.
   */
  "claimMatchers"?: Array<OIDCCloudAuthClaimMatcher>;
  /**
   * Time the configuration was created.
   */
  "createdAt"?: Date;
  /**
   * UUID of the user who created the configuration.
   */
  "createdBy"?: string;
  /**
   * Legacy glob pattern matched against the provider identity claim. A mapping uses either
   * `identity_pattern` or `claim_matchers`.
   */
  "identityPattern"?: string;
  /**
   * UUID of the registered Custom OIDC provider.
   */
  "providerId"?: string;
  /**
   * Time the configuration was last updated.
   */
  "updatedAt"?: Date;
  /**
   * UUID of the user who last updated the configuration.
   */
  "updatedBy"?: string;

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
      type: "Array<OIDCCloudAuthClaimMatcher>",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      format: "uuid",
    },
    identityPattern: {
      baseName: "identity_pattern",
      type: "string",
    },
    providerId: {
      baseName: "provider_id",
      type: "string",
      format: "uuid",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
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
    return OIDCCloudAuthIntakeMappingAttributesResponse.attributeTypeMap;
  }

  public constructor() {}
}
