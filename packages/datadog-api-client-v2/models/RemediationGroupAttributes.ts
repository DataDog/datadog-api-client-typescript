/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RemediationGroupFindings } from "./RemediationGroupFindings";
import { RemediationGroupImageUpdate } from "./RemediationGroupImageUpdate";
import { RemediationGroupOwners } from "./RemediationGroupOwners";
import { RemediationGroupPackageUpdate } from "./RemediationGroupPackageUpdate";
import { RemediationGroupStatus } from "./RemediationGroupStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a remediation group. Each group includes one remediation details object, which describes the
 * change to make: `package_update` for library vulnerabilities, or `image_update` for host and container
 * vulnerabilities.
 */
export class RemediationGroupAttributes {
  /**
   * UUID of the user assigned to the group's case. Omitted when the group has no case or no assignee.
   */
  "assigneeId"?: string;
  /**
   * The group's findings details.
   */
  "findings": RemediationGroupFindings;
  /**
   * Identifier of the type of group: `sca.package_update` for library vulnerabilities, or
   * `cloudvm.image_update` for host and container vulnerabilities. The group's remediation
   * details object, `package_update` or `image_update`, describes the change to make.
   */
  "groupingDefinitionId": string;
  /**
   * A container image, base image, or package to upgrade, for a group of host and container vulnerabilities. The
   * group gathers the open vulnerabilities of running production images that have a fix available, and groups
   * them by `repository_id`, `grouping_location`, `remediation_kind`, and `action`.
   */
  "imageUpdate"?: RemediationGroupImageUpdate;
  /**
   * Who should fix the group: the code owners of the group's findings, from their `@git.codeowners` attribute,
   * and their Datadog teams, from their `team` tag. A group with no owners has empty `items` and a `total` of 0.
   */
  "owners": RemediationGroupOwners;
  /**
   * A package to update in a repository, for a group of library vulnerabilities. The group
   * gathers the open vulnerabilities of direct dependencies that have a recommended fix, and groups them by
   * `@git.repository_id`, `@vulnerability.stack.ecosystem`, and `@remediation.recommended.name`.
   */
  "packageUpdate"?: RemediationGroupPackageUpdate;
  /**
   * Status of the remediation group: `triage` when the group has no case, or `open`, `in_progress`, or `closed`,
   * following the status of its case.
   */
  "status": RemediationGroupStatus;
  /**
   * Title of the group, which describes the change to make.
   */
  "title": string;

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
    assigneeId: {
      baseName: "assignee_id",
      type: "string",
    },
    findings: {
      baseName: "findings",
      type: "RemediationGroupFindings",
      required: true,
    },
    groupingDefinitionId: {
      baseName: "grouping_definition_id",
      type: "string",
      required: true,
    },
    imageUpdate: {
      baseName: "image_update",
      type: "RemediationGroupImageUpdate",
    },
    owners: {
      baseName: "owners",
      type: "RemediationGroupOwners",
      required: true,
    },
    packageUpdate: {
      baseName: "package_update",
      type: "RemediationGroupPackageUpdate",
    },
    status: {
      baseName: "status",
      type: "RemediationGroupStatus",
      required: true,
    },
    title: {
      baseName: "title",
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
    return RemediationGroupAttributes.attributeTypeMap;
  }

  public constructor() {}
}
