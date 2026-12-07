/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueLifecycleEventReference } from "./IssueLifecycleEventReference";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Relationship between the issue and the events Error Tracking recorded on it.
 * Returned when `lifecycle` is included.
 * Comments and other activity on the issue's case are in the case timeline,
 * `GET /api/v2/cases/{case_id}/timelines`, where `case_id` is the ID in the `case` relationship.
 */
export class IssueLifecycleRelationship {
  /**
   * Events in the issue's life cycle, newest first.
   */
  "data": Array<IssueLifecycleEventReference>;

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
    data: {
      baseName: "data",
      type: "Array<IssueLifecycleEventReference>",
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
    return IssueLifecycleRelationship.attributeTypeMap;
  }

  public constructor() {}
}
