/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A group of violations of a configuration policy.
 */
export class ConfigurationPolicyViolationGroupAttributes {
  /**
   * When the violations in this group were last evaluated.
   */
  "evaluatedAt"?: Date;
  /**
   * The user ID or team ID the group is keyed by, depending on `group_by`.
   */
  "groupKey": string;
  /**
   * The team IDs (when grouped by user) or user IDs (when grouped by team) in violation.
   */
  "groupValues": Array<string>;
  /**
   * The kind of resource in violation.
   */
  "resourceType": string;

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
    evaluatedAt: {
      baseName: "evaluated_at",
      type: "Date",
      format: "date-time",
    },
    groupKey: {
      baseName: "group_key",
      type: "string",
      required: true,
    },
    groupValues: {
      baseName: "group_values",
      type: "Array<string>",
      required: true,
    },
    resourceType: {
      baseName: "resource_type",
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
    return ConfigurationPolicyViolationGroupAttributes.attributeTypeMap;
  }

  public constructor() {}
}
