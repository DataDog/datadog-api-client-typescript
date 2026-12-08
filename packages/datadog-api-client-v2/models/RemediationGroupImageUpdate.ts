/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A container image, base image, or package to upgrade, for a group of host and container vulnerabilities
 * (`cloudvm.image_update`). The group gathers the open vulnerabilities of running production images that have
 * a fix available, and groups them by `repository_id`, `grouping_location`, `remediation_kind`, and `action`.
 */
export class RemediationGroupImageUpdate {
  /**
   * Name of the container image, base image, or package to upgrade. The value comes from the first of these
   * attributes that the findings have: `@remediation.container_image.latest_major.name`,
   * `@remediation.base_image.latest_major.name`, or `@remediation.recommended.name`.
   */
  "action": string;
  /**
   * Number of distinct values of `@advisory.id` across the group's findings.
   */
  "advisoryCount": Int64;
  /**
   * Number of distinct values of `@advisory.id` across the group's findings that have
   * `@risk.has_exploit_available` set to `true`.
   */
  "exploitableCveCount": Int64;
  /**
   * Number of distinct values of `@code_location.filename` across the group's findings. The count is 0 when
   * `grouping_location` is an image repository.
   */
  "fileCount": Int64;
  /**
   * File that contains the findings, from their `@code_location.filename` attribute. When no file is known,
   * the value is the findings' `@container_image.repository`, which is the image reference without its
   * registry and digest. The same image pulled from different registries or at different digests is in one
   * group. Findings that have neither attribute are not in any group.
   */
  "groupingLocation": string;
  /**
   * Whether `grouping_location` is a `@code_location.filename` rather than a `@container_image.repository`.
   */
  "locationIsFilename": boolean;
  /**
   * Kind of upgrade: `image_update` when the findings have a `@remediation.container_image.latest_major.name`,
   * `base_image_bump` when they have `@vulnerability.is_inherited_from_base_image` set to `true`, and
   * `package_update` otherwise.
   */
  "remediationKind": string;
  /**
   * Repository of the findings, from their `@git.repository_id` attribute. The value is `unknown` when the
   * findings have no repository, so findings without a repository share a group when their
   * `grouping_location`, `remediation_kind`, and `action` match.
   */
  "repositoryId": string;
  /**
   * Version to upgrade to: the `@remediation.container_image.latest_major.tag` or
   * `@remediation.base_image.latest_major.tag` of the image in `action`, or else the highest
   * `@remediation.recommended.version` across the group's findings. Omitted when no version is recommended
   * or when the recommended versions can't be ordered.
   */
  "targetVersion"?: string;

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
    action: {
      baseName: "action",
      type: "string",
      required: true,
    },
    advisoryCount: {
      baseName: "advisory_count",
      type: "number",
      required: true,
      format: "int64",
    },
    exploitableCveCount: {
      baseName: "exploitable_cve_count",
      type: "number",
      required: true,
      format: "int64",
    },
    fileCount: {
      baseName: "file_count",
      type: "number",
      required: true,
      format: "int64",
    },
    groupingLocation: {
      baseName: "grouping_location",
      type: "string",
      required: true,
    },
    locationIsFilename: {
      baseName: "location_is_filename",
      type: "boolean",
      required: true,
    },
    remediationKind: {
      baseName: "remediation_kind",
      type: "string",
      required: true,
    },
    repositoryId: {
      baseName: "repository_id",
      type: "string",
      required: true,
    },
    targetVersion: {
      baseName: "target_version",
      type: "string",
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
    return RemediationGroupImageUpdate.attributeTypeMap;
  }

  public constructor() {}
}
