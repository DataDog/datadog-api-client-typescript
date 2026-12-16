/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPolicyV2Status } from "./FleetConfigPolicyV2Status";
import { FleetConfigPolicyV2TargetPackage } from "./FleetConfigPolicyV2TargetPackage";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a configuration policy.
 */
export class FleetConfigPolicyV2CreateAttributes {
  /**
   * JSON string encoding a non-empty array of installer file operations (`delete`,
   * `merge-patch` with an object `patch`, or `jq` with an object `arguments` and a
   * canonical add-tag, delete-tag, or replace-tag `transform`). Plain text secrets marked by
   * the configuration schema are extracted into `SEC[uuid]` references; external `ENC[...]`
   * handles are preserved. Customer-supplied `SEC[...]` references and `RES[...]` restore
   * placeholders are rejected with `400`.
   */
  "configOperations": string;
  /**
   * Optional policy description. Defaults to an empty string when omitted.
   */
  "description"?: string;
  /**
   * Non-empty, non-whitespace human-readable name for the configuration policy.
   */
  "name": string;
  /**
   * Fleet host filter query. An omitted or empty query matches all hosts.
   */
  "query"?: string;
  /**
   * Lifecycle status of a configuration policy.
   */
  "status"?: FleetConfigPolicyV2Status;
  /**
   * Policy metadata tags, separate from agent configuration tags. Omitted or `null` values
   * become an empty array.
   */
  "tags"?: Array<string>;
  /**
   * APM packages with names starting with the case-sensitive prefix `datadog-apm`. Omitted
   * or `null` values become an empty array. Non-injector packages require a version
   * available in the organization's catalog; library major/minor aliases are preserved.
   * Explicit `datadog-apm-inject` entries are stripped, and the latest available injector is
   * selected automatically when an APM library is present.
   */
  "targetPackages"?: Array<FleetConfigPolicyV2TargetPackage>;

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
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FleetConfigPolicyV2CreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
