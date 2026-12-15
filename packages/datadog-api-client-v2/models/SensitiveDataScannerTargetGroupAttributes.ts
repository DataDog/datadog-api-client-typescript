/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SensitiveDataScannerGroupManagementMode } from "./SensitiveDataScannerGroupManagementMode";
import { SensitiveDataScannerGroupTarget } from "./SensitiveDataScannerGroupTarget";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a scanning group of a target.
 */
export class SensitiveDataScannerTargetGroupAttributes {
  /**
   * Description of the group.
   */
  "description": string;
  /**
   * Whether or not the group is enabled.
   */
  "isEnabled": boolean;
  /**
   * How the rules of the scanning group are managed. A `managed` group includes every library rule
   * with one of its subscribed rule labels. A `user` group only includes the rules added to it.
   */
  "managementMode"?: SensitiveDataScannerGroupManagementMode;
  /**
   * Name of the group.
   */
  "name": string;
  /**
   * Labels of the library rules included in a managed group. Empty for a user group.
   */
  "subscribedRuleLabels"?: Array<string>;
  /**
   * Targets the scanning group applies to. A scanning group has a single target for now.
   */
  "targets": Array<SensitiveDataScannerGroupTarget>;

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
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
      required: true,
    },
    managementMode: {
      baseName: "management_mode",
      type: "SensitiveDataScannerGroupManagementMode",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    subscribedRuleLabels: {
      baseName: "subscribed_rule_labels",
      type: "Array<string>",
    },
    targets: {
      baseName: "targets",
      type: "Array<SensitiveDataScannerGroupTarget>",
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
    return SensitiveDataScannerTargetGroupAttributes.attributeTypeMap;
  }

  public constructor() {}
}
