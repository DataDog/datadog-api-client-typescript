/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricServerFilteringEntryInput } from "./MetricServerFilteringEntryInput";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Server filtering rule replace attributes. The name is kept when omitted.
 */
export class MetricServerFilteringRuleReplaceAttributes {
  /**
   * Entries replacing the whole entry set.
   */
  "entries": Array<MetricServerFilteringEntryInput>;
  /**
   * Name of the filtering rule.
   */
  "name"?: string;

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
    entries: {
      baseName: "entries",
      type: "Array<MetricServerFilteringEntryInput>",
      required: true,
    },
    name: {
      baseName: "name",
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
    return MetricServerFilteringRuleReplaceAttributes.attributeTypeMap;
  }

  public constructor() {}
}
