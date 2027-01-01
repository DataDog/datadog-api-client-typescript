/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an entity.
 */
export class OutcomeIncludedEntityAttributes {
  /**
   * The API version of the entity definition.
   */
  "definitionApiVersion"?: string;
  /**
   * How the entity definition was ingested.
   */
  "definitionIngestionSource"?: string;
  /**
   * The display name of the entity.
   */
  "displayName"?: string;
  /**
   * The kind of the entity.
   */
  "kind"?: string;
  /**
   * The languages of the entity.
   */
  "languages"?: Array<string>;
  /**
   * The lifecycle of the entity.
   */
  "lifecycle"?: string;
  /**
   * The name of the entity.
   */
  "name"?: string;
  /**
   * The namespace of the entity.
   */
  "namespace"?: string;
  /**
   * The team that owns the entity.
   */
  "owner"?: string;
  /**
   * The tags of the entity.
   */
  "tags"?: Array<string>;
  /**
   * The tier of the entity.
   */
  "tier"?: string;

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
    definitionApiVersion: {
      baseName: "definition_api_version",
      type: "string",
    },
    definitionIngestionSource: {
      baseName: "definition_ingestion_source",
      type: "string",
    },
    displayName: {
      baseName: "display_name",
      type: "string",
    },
    kind: {
      baseName: "kind",
      type: "string",
    },
    languages: {
      baseName: "languages",
      type: "Array<string>",
    },
    lifecycle: {
      baseName: "lifecycle",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    namespace: {
      baseName: "namespace",
      type: "string",
    },
    owner: {
      baseName: "owner",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    tier: {
      baseName: "tier",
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
    return OutcomeIncludedEntityAttributes.attributeTypeMap;
  }

  public constructor() {}
}
