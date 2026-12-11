import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { JSONAPIErrorItem } from "./JSONAPIErrorItem";

/**
 * A feature flag error containing at least one JSON:API error object.
 */
export class FeatureFlagJSONAPIErrorResponse {
  /**
   * The error details.
   */
  "errors": Array<JSONAPIErrorItem>;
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
      type: "Array<JSONAPIErrorItem>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FeatureFlagJSONAPIErrorResponse.attributeTypeMap;
  }

  public constructor() {}
}
