/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStateChangeAttributes } from "./IssueStateChangeAttributes";
import { IssueStateChangeRelationships } from "./IssueStateChangeRelationships";
import { IssueStateChangeType } from "./IssueStateChangeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A change in the issue's state.
 */
export class IssueStateChange {
  /**
   * Object containing the information of a state change. Its `reason` explains why the state changed and
   * determines which other attributes are present.
   */
  "attributes": IssueStateChangeAttributes;
  /**
   * State change identifier.
   */
  "id": string;
  /**
   * Relationship between the state change and other resources.
   */
  "relationships"?: IssueStateChangeRelationships;
  /**
   * Type of the object.
   */
  "type": IssueStateChangeType;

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
      type: "IssueStateChangeAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "IssueStateChangeRelationships",
    },
    type: {
      baseName: "type",
      type: "IssueStateChangeType",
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
    return IssueStateChange.attributeTypeMap;
  }

  public constructor() {}
}
