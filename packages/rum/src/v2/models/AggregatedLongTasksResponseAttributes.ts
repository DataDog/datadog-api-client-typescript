import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AggregatedLongTasksByInvokerType } from "./AggregatedLongTasksByInvokerType";
import { AggregatedLongTasksResponseAttributesCriteria } from "./AggregatedLongTasksResponseAttributesCriteria";

/**
 * Attributes of an aggregated long tasks response.
 */
export class AggregatedLongTasksResponseAttributes {
  /**
   * The RUM application ID that was analyzed.
   */
  "applicationId": string;
  /**
   * Performance criteria used to filter view instances by a metric threshold, or null if no
   * criteria were applied.
   */
  "criteria": AggregatedLongTasksResponseAttributesCriteria | null;
  /**
   * Start of the analyzed time range as a Unix timestamp in seconds.
   */
  "from": number;
  /**
   * Long task statistics grouped by invoker type, sorted by impact score descending.
   */
  "longTasksByInvokerType": Array<AggregatedLongTasksByInvokerType>;
  /**
   * IDs of sampled views that contain at least one long task. At most 50 IDs are returned.
   */
  "sampledViewIds": Array<string>;
  /**
   * End of the analyzed time range as a Unix timestamp in seconds.
   */
  "to": number;
  /**
   * Number of sampled views that contain at least one long task.
   */
  "viewCount": number;
  /**
   * The RUM view name that was analyzed.
   */
  "viewName": string;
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
    applicationId: {
      baseName: "application_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    criteria: {
      baseName: "criteria",
      type: "AggregatedLongTasksResponseAttributesCriteria",
      required: true,
    },
    from: {
      baseName: "from",
      type: "number",
      required: true,
      format: "int64",
    },
    longTasksByInvokerType: {
      baseName: "long_tasks_by_invoker_type",
      type: "Array<AggregatedLongTasksByInvokerType>",
      required: true,
    },
    sampledViewIds: {
      baseName: "sampled_view_ids",
      type: "Array<string>",
      required: true,
    },
    to: {
      baseName: "to",
      type: "number",
      required: true,
      format: "int64",
    },
    viewCount: {
      baseName: "view_count",
      type: "number",
      required: true,
      format: "int32",
    },
    viewName: {
      baseName: "view_name",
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
    return AggregatedLongTasksResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
