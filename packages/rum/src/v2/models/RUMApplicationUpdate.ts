import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RUMApplicationUpdateAttributes } from "./RUMApplicationUpdateAttributes";
import { RUMApplicationUpdateType } from "./RUMApplicationUpdateType";

/**
 * RUM application update.
 */
export class RUMApplicationUpdate {
  /**
   * RUM application update attributes. Only the attributes you provide are changed. Omitted attributes keep their current value.
   * Changing `product_analytics_retention_state` or `product_analytics_replay_sample_rate` requires the `product_analytics_apps_write` permission.
   */
  "attributes"?: RUMApplicationUpdateAttributes;
  /**
   * RUM application ID.
   */
  "id": string;
  /**
   * RUM application update type.
   */
  "type": RUMApplicationUpdateType;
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
      type: "RUMApplicationUpdateAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "RUMApplicationUpdateType",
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
    return RUMApplicationUpdate.attributeTypeMap;
  }

  public constructor() {}
}
