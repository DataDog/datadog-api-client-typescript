/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RemediationGroupAttributes } from "./RemediationGroupAttributes";
import { RemediationGroupRelationships } from "./RemediationGroupRelationships";
import { RemediationGroupType } from "./RemediationGroupType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A remediation group.
 */
export class RemediationGroupData {
  /**
   * Attributes of a remediation group. Each group includes one remediation details object, which describes the
   * change to make: `package_update` for library vulnerabilities, or `image_update` for host and container
   * vulnerabilities.
   */
  "attributes": RemediationGroupAttributes;
  /**
   * Unique identifier of the group, which stays the same across searches. The get remediation group
   * endpoint takes it as `remediation_group_id`. Treat it as an opaque string.
   */
  "id": string;
  /**
   * Relationships of a remediation group.
   */
  "relationships": RemediationGroupRelationships;
  /**
   * Remediation groups resource type.
   */
  "type": RemediationGroupType;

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
      type: "RemediationGroupAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "RemediationGroupRelationships",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RemediationGroupType",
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
    return RemediationGroupData.attributeTypeMap;
  }

  public constructor() {}
}
