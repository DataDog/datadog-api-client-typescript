/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingRelatedSignals } from "./SignalGroupingRelatedSignals";
import { SignalGroupingSignalSelection } from "./SignalGroupingSignalSelection";
import { SignalGroupingStrategySpecKeyPart } from "./SignalGroupingStrategySpecKeyPart";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The definition of a user-defined strategy, as written by the user.
 */
export class SignalGroupingStrategySpec {
  /**
   * The key parts that related security signals must share with the triggering security signal, written as key part names joined with `AND` and `OR`, such as `(user OR host) AND domain`. Operators are uppercase, and a space between two names means `AND`. `AND` takes precedence over `OR`. Parentheses nest up to 3 levels, with up to 20 terms in total. The condition must use every key part defined in `key_parts`, and no others. Use up to 1000 characters.
   */
  "condition": string;
  /**
   * Values extracted from security signals to group them. Each key part name must be unique.
   */
  "keyParts": Array<SignalGroupingStrategySpecKeyPart>;
  /**
   * The security signals that can join a group.
   */
  "related": SignalGroupingRelatedSignals;
  /**
   * The security signals that can start a group.
   */
  "triggering": SignalGroupingSignalSelection;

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
    condition: {
      baseName: "condition",
      type: "string",
      required: true,
    },
    keyParts: {
      baseName: "key_parts",
      type: "Array<SignalGroupingStrategySpecKeyPart>",
      required: true,
    },
    related: {
      baseName: "related",
      type: "SignalGroupingRelatedSignals",
      required: true,
    },
    triggering: {
      baseName: "triggering",
      type: "SignalGroupingSignalSelection",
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
    return SignalGroupingStrategySpec.attributeTypeMap;
  }

  public constructor() {}
}
