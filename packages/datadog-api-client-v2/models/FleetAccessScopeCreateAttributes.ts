/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetAccessScopeFeatures } from "./FleetAccessScopeFeatures";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating an access scope.
 */
export class FleetAccessScopeCreateAttributes {
  /**
   * Human-readable name of the scope. Trimmed, non-empty, at most 255 characters, no control characters.
   */
  "description": string;
  /**
   * Deployment kinds governed by the access scope.
   */
  "features": FleetAccessScopeFeatures;
  /**
   * Fleet query defining which Agents belong to the scope. At most 2048 bytes. Defaults to an empty string, which matches every Agent.
   */
  "query"?: string;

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
    features: {
      baseName: "features",
      type: "FleetAccessScopeFeatures",
      required: true,
    },
    query: {
      baseName: "query",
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
    return FleetAccessScopeCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
