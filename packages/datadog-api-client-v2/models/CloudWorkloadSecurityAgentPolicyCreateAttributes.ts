/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Create a new Cloud Workload Security Agent policy
 */
export class CloudWorkloadSecurityAgentPolicyCreateAttributes {
  /**
   * The ID of a custom policy to copy. The new policy starts with the rules of that policy and, unless
   * `hostTags` or `hostTagsLists` is set, its host tags.
   * Datadog-managed policies cannot be cloned.
   */
  "clones"?: string;
  /**
   * The description of the policy
   */
  "description"?: string;
  /**
   * Whether the policy is enabled. Defaults to `true`. A policy created with `clones` is always created disabled.
   */
  "enabled"?: boolean;
  /**
   * The host tags defining where this policy is deployed.
   * Deprecated: use `hostTagsLists` instead. `hostTags` and `hostTagsLists` cannot both be set.
   */
  "hostTags"?: Array<string>;
  /**
   * The host tags defining where this policy is deployed, the inner values are linked with AND, the outer values
   * are linked with OR.
   * `hostTags` and `hostTagsLists` cannot both be set.
   */
  "hostTagsLists"?: Array<Array<string>>;
  /**
   * The name of the policy. It must be unique: a name already used by another policy returns a `400` error.
   */
  "name": string;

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
    clones: {
      baseName: "clones",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    hostTags: {
      baseName: "hostTags",
      type: "Array<string>",
    },
    hostTagsLists: {
      baseName: "hostTagsLists",
      type: "Array<Array<string>>",
    },
    name: {
      baseName: "name",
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
    return CloudWorkloadSecurityAgentPolicyCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
