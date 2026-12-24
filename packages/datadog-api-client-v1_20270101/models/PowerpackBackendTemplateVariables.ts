/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { PowerpackBackendTemplateVariable } from "./PowerpackBackendTemplateVariable";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Powerpack Backend Template Variables.
 */
export class PowerpackBackendTemplateVariables {
  /**
   * Controlled by powerpack.
   */
  "controlledByPowerpack": Array<PowerpackBackendTemplateVariable>;
  /**
   * Controlled externally.
   */
  "controlledExternally": Array<PowerpackBackendTemplateVariable>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    controlledByPowerpack: {
      baseName: "controlled_by_powerpack",
      type: "Array<PowerpackBackendTemplateVariable>",
      required: true,
    },
    controlledExternally: {
      baseName: "controlled_externally",
      type: "Array<PowerpackBackendTemplateVariable>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return PowerpackBackendTemplateVariables.attributeTypeMap;
  }

  public constructor() {}
}
