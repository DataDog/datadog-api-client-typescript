import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { ApplicationSecurityWafCustomRuleOutputAttribute } from "./ApplicationSecurityWafCustomRuleOutputAttribute";

/**
 * What the WAF custom rule produces when it matches, instead of an action. Cannot be combined with `action`.
 */
export class ApplicationSecurityWafCustomRuleOutput {
  /**
   * Attributes added to the trace.
   */
  "attributes"?: Array<ApplicationSecurityWafCustomRuleOutputAttribute>;
  /**
   * Indicates whether a security event is generated. Defaults to `true`.
   */
  "event"?: boolean;
  /**
   * Indicates whether the trace is kept. Defaults to `true`.
   */
  "keep"?: boolean;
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
      type: "Array<ApplicationSecurityWafCustomRuleOutputAttribute>",
    },
    event: {
      baseName: "event",
      type: "boolean",
    },
    keep: {
      baseName: "keep",
      type: "boolean",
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
    return ApplicationSecurityWafCustomRuleOutput.attributeTypeMap;
  }

  public constructor() {}
}
