/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleAttributesRequest } from "./RuleAttributesRequest";
import { RuleType } from "./RuleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for the request to update a scorecard rule.
 */
export class UpdateRuleRequestData {
  /**
   * Attributes for creating or updating a rule. Server-managed fields (created_at, modified_at, custom) are excluded.
   * Set the scorecard with one of `scorecard_id` or `scorecard_name`. When both are sent, `scorecard_id` is used.
   * For a rule defined in a Git repository (`source_repo_id` or `source_file_path` is set), an update ignores the policy and scope fields and changes only the other attributes.
   */
  "attributes"?: RuleAttributesRequest;
  /**
   * The JSON:API type for scorecard rules.
   */
  "type"?: RuleType;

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
    attributes: {
      baseName: "attributes",
      type: "RuleAttributesRequest",
    },
    type: {
      baseName: "type",
      type: "RuleType",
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
    return UpdateRuleRequestData.attributeTypeMap;
  }

  public constructor() {}
}
