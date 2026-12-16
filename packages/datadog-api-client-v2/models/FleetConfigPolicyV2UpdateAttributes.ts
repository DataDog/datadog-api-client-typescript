/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPolicyV2Status } from "./FleetConfigPolicyV2Status";
import { FleetConfigPolicyV2TargetPackage } from "./FleetConfigPolicyV2TargetPackage";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Full set of mutable attributes for replacing a configuration policy. Omitted optional fields
 * reset to their defaults.
 */
export class FleetConfigPolicyV2UpdateAttributes {
  /**
   * JSON string encoding a non-empty array of installer file operations (`delete`,
   * `merge-patch` with an object `patch`, or `jq` with an object `arguments` and a
   * canonical add-tag, delete-tag, or replace-tag `transform`). Retain `SEC[uuid]`
   * references from the current policy version at their secret fields, or supply new plain
   * text values to extract. Foreign, stale, or misplaced references and `RES[...]` restore
   * placeholders return `400`; external `ENC[...]` handles are preserved.
   */
  "configOperations": string;
  /**
   * Policy description. Omitting this field clears the stored description.
   */
  "description"?: string;
  /**
   * Non-empty, non-whitespace human-readable name for the configuration policy.
   */
  "name": string;
  /**
   * Fleet host filter query. Omitting this field resets the query to match all hosts.
   */
  "query"?: string;
  /**
   * Lifecycle status of a configuration policy.
   */
  "status"?: FleetConfigPolicyV2Status;
  /**
   * Policy metadata tags, separate from agent configuration tags. Omitted or `null` values
   * clear the stored tags.
   */
  "tags"?: Array<string>;
  /**
   * APM packages with names starting with the case-sensitive prefix `datadog-apm`. Omitted
   * or `null` values clear the stored list. Non-injector packages require a version
   * available in the organization's catalog; library major/minor aliases are preserved.
   * Explicit `datadog-apm-inject` entries are stripped, and the latest available injector is
   * selected automatically when an APM library is present.
   */
  "targetPackages"?: Array<FleetConfigPolicyV2TargetPackage>;
  /**
   * Optional positive integer optimistic concurrency precondition. A stale value returns
   * `409` before reading secrets or saving. Omit for unconditional replacement.
   */
  "version"?: Int64;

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
    configOperations: {
      baseName: "config_operations",
      type: "string",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "FleetConfigPolicyV2Status",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    targetPackages: {
      baseName: "target_packages",
      type: "Array<FleetConfigPolicyV2TargetPackage>",
    },
    version: {
      baseName: "version",
      type: "number",
      format: "int64",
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
    return FleetConfigPolicyV2UpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
