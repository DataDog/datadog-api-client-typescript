/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationRule } from "./FindingNotificationRule";
import { FindingNotificationRuleListLinks } from "./FindingNotificationRuleListLinks";
import { FindingNotificationRuleListMeta } from "./FindingNotificationRuleListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The list of notification rules, with pagination metadata.
 */
export class FindingNotificationRuleListResponse {
  /**
   * The list of notification rules.
   */
  "data": Array<FindingNotificationRule>;
  /**
   * Pagination links for the list of notification rules.
   */
  "links": FindingNotificationRuleListLinks;
  /**
   * Metadata for the list of notification rules.
   */
  "meta": FindingNotificationRuleListMeta;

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
    data: {
      baseName: "data",
      type: "Array<FindingNotificationRule>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "FindingNotificationRuleListLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "FindingNotificationRuleListMeta",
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
    return FindingNotificationRuleListResponse.attributeTypeMap;
  }

  public constructor() {}
}
