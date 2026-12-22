/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetAccessScopeFeatures } from "./FleetAccessScopeFeatures";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an access scope.
 */
export class FleetAccessScopeAttributes {
  /**
   * Time the scope was created.
   */
  "createdAt": Date;
  /**
   * Handle of the user who created the scope.
   */
  "createdBy"?: string;
  /**
   * Human-readable name of the access scope.
   */
  "description": string;
  /**
   * Deployment kinds governed by the access scope.
   */
  "features": FleetAccessScopeFeatures;
  /**
   * Fleet query defining which hosts belong to the scope. An empty string matches every Agent.
   */
  "query": string;
  /**
   * Time the scope was last updated.
   */
  "updatedAt": Date;
  /**
   * Handle of the user who last updated the scope.
   */
  "updatedBy"?: string;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
    },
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
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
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
    return FleetAccessScopeAttributes.attributeTypeMap;
  }

  public constructor() {}
}
