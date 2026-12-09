/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringBatchMigrationResourceLogCoverageQuery } from "./SecurityMonitoringBatchMigrationResourceLogCoverageQuery";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * How many of the logs the translated rule matches are analyzed by Cloud SIEM.
 */
export class SecurityMonitoringBatchMigrationResourceLogCoverage {
  /**
   * When the counts were computed, in RFC 3339 format.
   */
  "createdAt": Date;
  /**
   * One entry per counted query, in the order of the rule's queries.
   */
  "queries": Array<SecurityMonitoringBatchMigrationResourceLogCoverageQuery>;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    queries: {
      baseName: "queries",
      type: "Array<SecurityMonitoringBatchMigrationResourceLogCoverageQuery>",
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
    return SecurityMonitoringBatchMigrationResourceLogCoverage.attributeTypeMap;
  }

  public constructor() {}
}
