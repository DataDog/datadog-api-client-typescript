/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RemediationGroupFindingsBySeverity } from "./RemediationGroupFindingsBySeverity";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The group's findings: their counts and the query that selects them. The counts are of the group's open
 * findings or, for a closed group with no open findings, of its auto-closed findings. The counts include every
 * finding in the group, including findings that don't match `filter[query]`.
 */
export class RemediationGroupFindings {
  /**
   * Number of the group's findings for each value of their `@severity` attribute. The response includes every
   * level, including levels with a count of zero.
   */
  "bySeverity": RemediationGroupFindingsBySeverity;
  /**
   * Query that selects exactly the findings that the counts cover, to use with the
   * [search security findings endpoint](https://docs.datadoghq.com/api/latest/security-monitoring/#search-security-findings).
   * It contains the grouping definition's search, the `@finding_type` it covers, and one exact term for each
   * field that identifies the group, such as `repository_id`, `ecosystem`, and `package_name` for
   * `package_update`. It searches for `@status:auto_closed` findings when the counts are of auto-closed
   * findings. For `cloudvm.image_update`, it matches findings with no `@git.repository_id` when
   * `repository_id` is `unknown`, and matches `grouping_location` against `@code_location.filename`, or
   * against `@container_image.repository` for findings with no file.
   */
  "query": string;
  /**
   * Number of findings in the group that the counts cover.
   */
  "total": Int64;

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
    bySeverity: {
      baseName: "by_severity",
      type: "RemediationGroupFindingsBySeverity",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    total: {
      baseName: "total",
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
    return RemediationGroupFindings.attributeTypeMap;
  }

  public constructor() {}
}
