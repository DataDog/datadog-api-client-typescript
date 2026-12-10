/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CreateVariant } from "./CreateVariant";
import { FeatureFlagDistributionChannel } from "./FeatureFlagDistributionChannel";
import { UpdateFeatureFlagStalenessStatus } from "./UpdateFeatureFlagStalenessStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for updating a feature flag.
 */
export class UpdateFeatureFlagAttributes {
  /**
   * The description of the feature flag.
   */
  "description"?: string;
  /**
   * The distribution channel for the feature flag.
   */
  "distributionChannel"?: FeatureFlagDistributionChannel;
  /**
   * JSON schema for validation when value_type is JSON.
   */
  "jsonSchema"?: string;
  /**
   * The name of the feature flag.
   */
  "name"?: string;
  /**
   * Whether changes to this feature flag require approval. Setting it to `false` requires the
   * Feature Flag Approvals Override permission.
   */
  "requireApproval"?: boolean;
  /**
   * The lifecycle to set. `ACTIVE` makes the flag temporary; `PERMANENT` excludes it from
   * staleness detection. Either value clears any snooze; omit the field to keep the lifecycle.
   * Do not copy the top-level `staleness_status` from a response into this field: that legacy
   * response field is always `ACTIVE`.
   */
  "stalenessStatus"?: UpdateFeatureFlagStalenessStatus;
  /**
   * Tags associated with the feature flag. This field replaces the full set of
   * existing tags; omit it to leave tags unchanged, or pass an empty array to
   * clear all tags. The owning team is set by including a tag of the form
   * `team:<team-handle>` in this array.
   */
  "tags"?: Array<string>;
  /**
   * The complete set of variants of the feature flag. Omit it to leave variants unchanged.
   * Variants are matched by `key`: stored variants missing from the array are deleted, new keys
   * are created, and existing variants keep their IDs. Moving a name from one surviving variant
   * to another surviving variant in one request (such as swapping or chaining renames) is not
   * supported and returns 409; names freed by variants omitted from the array can be reused in
   * the same request. Must contain at least one variant.
   */
  "variants"?: Array<CreateVariant>;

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
    description: {
      baseName: "description",
      type: "string",
    },
    distributionChannel: {
      baseName: "distribution_channel",
      type: "FeatureFlagDistributionChannel",
    },
    jsonSchema: {
      baseName: "json_schema",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    requireApproval: {
      baseName: "require_approval",
      type: "boolean",
    },
    stalenessStatus: {
      baseName: "staleness_status",
      type: "UpdateFeatureFlagStalenessStatus",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    variants: {
      baseName: "variants",
      type: "Array<CreateVariant>",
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
    return UpdateFeatureFlagAttributes.attributeTypeMap;
  }

  public constructor() {}
}
