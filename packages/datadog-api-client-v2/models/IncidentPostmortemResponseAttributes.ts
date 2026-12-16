/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentPostmortemStatus } from "./IncidentPostmortemStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an incident postmortem.
 */
export class IncidentPostmortemResponseAttributes {
  /**
   * Timestamp when the postmortem was created.
   */
  "created": Date;
  /**
   * The ID of the postmortem document in the platform that stores it. Empty when the
   * platform is not recognized.
   */
  "documentId": string;
  /**
   * The platform that stores the postmortem document: `datadog_notebooks`, `confluence`,
   * `google_docs`, or `notion`. Empty when the platform is not recognized.
   */
  "documentType": string;
  /**
   * The URL of the postmortem document.
   */
  "documentUrl": string;
  /**
   * Timestamp when the postmortem was last modified.
   */
  "modified": Date;
  /**
   * The review status of the postmortem.
   */
  "status": IncidentPostmortemStatus;
  /**
   * The title of the postmortem document.
   */
  "title": string;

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
    created: {
      baseName: "created",
      type: "Date",
      required: true,
      format: "date-time",
    },
    documentId: {
      baseName: "document_id",
      type: "string",
      required: true,
    },
    documentType: {
      baseName: "document_type",
      type: "string",
      required: true,
    },
    documentUrl: {
      baseName: "document_url",
      type: "string",
      required: true,
    },
    modified: {
      baseName: "modified",
      type: "Date",
      required: true,
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "IncidentPostmortemStatus",
      required: true,
    },
    title: {
      baseName: "title",
      type: "string",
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
    return IncidentPostmortemResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
