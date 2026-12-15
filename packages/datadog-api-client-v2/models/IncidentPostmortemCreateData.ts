/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentPostmortemCreateAttributes } from "./IncidentPostmortemCreateAttributes";
import { IncidentPostmortemType } from "./IncidentPostmortemType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Incident postmortem data for a create request.
 */
export class IncidentPostmortemCreateData {
  /**
   * Attributes for creating an incident postmortem. Send `title` and `document_url` to link
   * an existing document, or `postmortem_template_id` to generate one from a template.
   */
  "attributes": IncidentPostmortemCreateAttributes;
  /**
   * Incident postmortem resource type.
   */
  "type": IncidentPostmortemType;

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
      type: "IncidentPostmortemCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "IncidentPostmortemType",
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
    return IncidentPostmortemCreateData.attributeTypeMap;
  }

  public constructor() {}
}
