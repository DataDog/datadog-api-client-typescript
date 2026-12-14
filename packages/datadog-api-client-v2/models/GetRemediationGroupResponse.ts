/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingCaseResponseData } from "./FindingCaseResponseData";
import { RemediationGroupData } from "./RemediationGroupData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A remediation group.
 */
export class GetRemediationGroupResponse {
  /**
   * A remediation group.
   */
  "data": RemediationGroupData;
  /**
   * The group's case, when the group has one.
   */
  "included"?: Array<FindingCaseResponseData>;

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
      type: "RemediationGroupData",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<FindingCaseResponseData>",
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
    return GetRemediationGroupResponse.attributeTypeMap;
  }

  public constructor() {}
}
