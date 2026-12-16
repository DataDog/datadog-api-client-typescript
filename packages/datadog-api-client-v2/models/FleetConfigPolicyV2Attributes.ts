/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPolicyV2ReconciliationSummary } from "./FleetConfigPolicyV2ReconciliationSummary";
import { FleetConfigPolicyV2Status } from "./FleetConfigPolicyV2Status";
import { FleetConfigPolicyV2TargetPackage } from "./FleetConfigPolicyV2TargetPackage";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a Fleet Automation configuration policy returned on read.
 */
export class FleetConfigPolicyV2Attributes {
  /**
   * JSON-encoded array of installer file operations. Extracted secrets are represented as
   * `SEC[uuid]` references, never plain text.
   */
  "configOperations": string;
  /**
   * Unix timestamp in seconds when the configuration policy was created.
   */
  "createdAtUnix"?: Int64;
  /**
   * Handle of the authenticated user or service account that created the configuration policy.
   */
  "createdBy"?: string;
  /**
   * Description of the configuration policy.
   */
  "description": string;
  /**
   * Summary of the latest reconciliation job for the configuration policy, or `null` if none
   * has run.
   */
  "latestReconciliation": FleetConfigPolicyV2ReconciliationSummary | null;
  /**
   * Human-readable name of the configuration policy.
   */
  "name": string;
  /**
   * Fleet host filter query. An empty string matches all hosts.
   */
  "query": string;
  /**
   * Lifecycle status of a configuration policy.
   */
  "status": FleetConfigPolicyV2Status;
  /**
   * Policy metadata tags, separate from agent configuration tags.
   */
  "tags": Array<string>;
  /**
   * Prepared APM packages managed by the configuration policy.
   */
  "targetPackages": Array<FleetConfigPolicyV2TargetPackage>;
  /**
   * Unix timestamp in seconds when the configuration policy was last updated.
   */
  "updatedAtUnix"?: Int64;
  /**
   * Handle of the authenticated user or service account that last updated the configuration policy.
   */
  "updatedBy"?: string;
  /**
   * Server-owned version, starting at 1 and incremented on each replacement.
   */
  "version": Int64;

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
    createdAtUnix: {
      baseName: "created_at_unix",
      type: "number",
      format: "int64",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    latestReconciliation: {
      baseName: "latest_reconciliation",
      type: "FleetConfigPolicyV2ReconciliationSummary",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "FleetConfigPolicyV2Status",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    targetPackages: {
      baseName: "target_packages",
      type: "Array<FleetConfigPolicyV2TargetPackage>",
      required: true,
    },
    updatedAtUnix: {
      baseName: "updated_at_unix",
      type: "number",
      format: "int64",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
    },
    version: {
      baseName: "version",
      type: "number",
      required: true,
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
    return FleetConfigPolicyV2Attributes.attributeTypeMap;
  }

  public constructor() {}
}
