/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformSavedActionInput } from "./ActionPlatformSavedActionInput";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Reusable action configuration.
 */
export class ActionPlatformSavedActionSnippet {
  /**
   * Action inputs.
   */
  "actionInputs"?: Array<ActionPlatformSavedActionInput>;
  /**
   * Completion condition and retry strategy.
   */
  "completionGate"?: { [key: string]: any };
  /**
   * Connection identifier.
   */
  "connectionId"?: string;
  /**
   * Integration enum value.
   */
  "connectionIntegration"?: Int64;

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
    actionInputs: {
      baseName: "actionInputs",
      type: "Array<ActionPlatformSavedActionInput>",
    },
    completionGate: {
      baseName: "completionGate",
      type: "{ [key: string]: any; }",
    },
    connectionId: {
      baseName: "connectionId",
      type: "string",
    },
    connectionIntegration: {
      baseName: "connectionIntegration",
      type: "number",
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
    return ActionPlatformSavedActionSnippet.attributeTypeMap;
  }

  public constructor() {}
}
