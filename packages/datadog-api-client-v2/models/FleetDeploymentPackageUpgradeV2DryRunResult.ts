/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Validation result of a package upgrade deployment dry run. Populated only when
 * `dry_run` is `true` on `POST /api/v2/fleet/deployments/upgrade`; absent on real
 * deployments and list responses.
 */
export class FleetDeploymentPackageUpgradeV2DryRunResult {
  /**
   * Breakdown of ineligible host counts by reason. Only includes reasons with a
   * non-zero count. Absent from the response when no targeted host is ineligible.
   */
  "nonUpgradableByReason"?: { [key: string]: Int64 };
  /**
   * Number of targeted hosts that are not eligible for this package upgrade.
   */
  "nonUpgradableHosts"?: Int64;
  /**
   * Whether the target packages and versions passed catalog validation.
   */
  "packagesValidated"?: boolean;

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
    nonUpgradableByReason: {
      baseName: "non_upgradable_by_reason",
      type: "{ [key: string]: number; }",
      format: "int64",
    },
    nonUpgradableHosts: {
      baseName: "non_upgradable_hosts",
      type: "number",
      format: "int64",
    },
    packagesValidated: {
      baseName: "packages_validated",
      type: "boolean",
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
    return FleetDeploymentPackageUpgradeV2DryRunResult.attributeTypeMap;
  }

  public constructor() {}
}
