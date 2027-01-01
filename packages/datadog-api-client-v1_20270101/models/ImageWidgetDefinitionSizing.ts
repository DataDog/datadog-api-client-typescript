/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ImageSizing } from "./ImageSizing";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How to size the image in the widget, mapped to CSS `object-fit`: `fill`, `contain` (default), `cover`, `none`, or `scale-down`. Legacy aliases `zoom`, `fit`, and `center` are also accepted; numeric values are accepted for legacy compatibility but have no effect.
 */

export type ImageWidgetDefinitionSizing = number | ImageSizing | UnparsedObject;
