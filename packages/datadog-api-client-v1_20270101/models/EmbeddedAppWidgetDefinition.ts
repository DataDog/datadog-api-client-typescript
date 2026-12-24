/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EmbeddedAppWidgetDefinitionAppId } from "./EmbeddedAppWidgetDefinitionAppId";
import { EmbeddedAppWidgetDefinitionTemplateId } from "./EmbeddedAppWidgetDefinitionTemplateId";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The embedded app widget displays an App Builder app on a dashboard. Exactly one of `app_id` or `template_id` must be provided; they cannot be provided together.
 */

export type EmbeddedAppWidgetDefinition =
  | EmbeddedAppWidgetDefinitionAppId
  | EmbeddedAppWidgetDefinitionTemplateId
  | UnparsedObject;
