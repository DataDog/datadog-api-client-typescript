/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RemediationGroupFindingsBySeverity } from "./RemediationGroupFindingsBySeverity";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The group's findings details.
 */
export class RemediationGroupFindings {
  /**
   * Number of the group's findings for each value of their `@severity` attribute. The response includes every
   * level, including levels with a count of zero.
   */
  "bySeverity": RemediationGroupFindingsBySeverity;
  /**
   * Query to list the findings that the remediation group contains, to use with the
   * [search security findings endpoint](https://docs.datadoghq.com/api/latest/security-monitoring/#search-security-findings).
   */
  "query": string;
  /**
   * Number of findings in the group.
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
