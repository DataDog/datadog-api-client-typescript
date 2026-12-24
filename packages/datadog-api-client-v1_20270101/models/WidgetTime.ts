/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { WidgetTimeFixed } from "./WidgetTimeFixed";
import { WidgetTimeLive } from "./WidgetTimeLive";
import { WidgetTimeLiveSpan } from "./WidgetTimeLiveSpan";
import { WidgetTimeVariant3 } from "./WidgetTimeVariant3";
import { WidgetTimeVariant5 } from "./WidgetTimeVariant5";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Widget Time.
 */

export type WidgetTime =
  | WidgetTimeFixed
  | WidgetTimeLive
  | WidgetTimeVariant3
  | WidgetTimeLiveSpan
  | WidgetTimeVariant5
  | UnparsedObject;
