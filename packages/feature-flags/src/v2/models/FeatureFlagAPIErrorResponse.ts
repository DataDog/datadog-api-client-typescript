import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

/**
 * A feature flag authorization error containing at least one error message.
 */
export class FeatureFlagAPIErrorResponse {
  /**
   * The authorization error messages.
   */
  "errors": Array<string>;
  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    errors: {
      baseName: "errors",
      type: "Array<string>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FeatureFlagAPIErrorResponse.attributeTypeMap;
  }

  public constructor() {}
}
