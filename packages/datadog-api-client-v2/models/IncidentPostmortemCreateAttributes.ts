/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { PostmortemCell } from "./PostmortemCell";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating an incident postmortem. Send `title` and `document_url` to link
 * an existing document, or `postmortem_template_id` to generate one from a template.
 */
export class IncidentPostmortemCreateAttributes {
  /**
   * The postmortem cells, for templates stored in Datadog Notebooks.
   */
  "cells"?: Array<PostmortemCell>;
  /**
   * The postmortem content in Markdown, for templates stored in Confluence, Google Docs,
   * or Notion.
   */
  "content"?: string;
  /**
   * The URL of an existing postmortem document to link. Ignored when `postmortem_template_id` is set.
   */
  "documentUrl"?: string;
  /**
   * The ID of the postmortem template to generate the document from.
   */
  "postmortemTemplateId"?: string;
  /**
   * The title of the postmortem. Required with `document_url`. Ignored for Datadog
   * Notebooks templates, which name the notebook after the incident.
   */
  "title"?: string;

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
    cells: {
      baseName: "cells",
      type: "Array<PostmortemCell>",
    },
    content: {
      baseName: "content",
      type: "string",
    },
    documentUrl: {
      baseName: "document_url",
      type: "string",
    },
    postmortemTemplateId: {
      baseName: "postmortem_template_id",
      type: "string",
      format: "uuid",
    },
    title: {
      baseName: "title",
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
    return IncidentPostmortemCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
