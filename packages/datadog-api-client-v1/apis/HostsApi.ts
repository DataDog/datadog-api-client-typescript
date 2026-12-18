import {
  BaseAPIRequestFactory,
  RequiredError,
} from "../../datadog-api-client-common/baseapi";
import {
  Configuration,
  applySecurityAuthentication,
} from "../../datadog-api-client-common/configuration";
import {
  RequestContext,
  HttpMethod,
  ResponseContext,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";
import { Int64Input } from "../../datadog-api-client-common/util";

import { APIErrorResponse } from "../models/APIErrorResponse";
import { HostListResponse } from "../models/HostListResponse";
import { HostMuteResponse } from "../models/HostMuteResponse";
import { HostMuteSettings } from "../models/HostMuteSettings";
import { HostTotals } from "../models/HostTotals";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class HostsApiRequestFactory extends BaseAPIRequestFactory {
  public async getHostTotals(
    from?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v1/hosts/totals";

    // Make Request Context
    const requestContext = _config
      .getServer("v1.HostsApi.getHostTotals")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (from !== undefined) {
      requestContext.setQueryParam(
        "from",
        ObjectSerializer.serialize(from, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listHosts(
    filter?: string,
    sortField?: string,
    sortDir?: string,
    start?: Int64Input,
    count?: Int64Input,
    from?: Int64Input,
    includeMutedHostsData?: boolean,
    includeHostsMetadata?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v1/hosts";

    // Make Request Context
    const requestContext = _config
      .getServer("v1.HostsApi.listHosts")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filter !== undefined) {
      requestContext.setQueryParam(
        "filter",
        ObjectSerializer.serialize(filter, "string", ""),
        ""
      );
    }
    if (sortField !== undefined) {
      requestContext.setQueryParam(
        "sort_field",
        ObjectSerializer.serialize(sortField, "string", ""),
        ""
      );
    }
    if (sortDir !== undefined) {
      requestContext.setQueryParam(
        "sort_dir",
        ObjectSerializer.serialize(sortDir, "string", ""),
        ""
      );
    }
    if (start !== undefined) {
      requestContext.setQueryParam(
        "start",
        ObjectSerializer.serialize(start, "number", "int64"),
        ""
      );
    }
    if (count !== undefined) {
      requestContext.setQueryParam(
        "count",
        ObjectSerializer.serialize(count, "number", "int64"),
        ""
      );
    }
    if (from !== undefined) {
      requestContext.setQueryParam(
        "from",
        ObjectSerializer.serialize(from, "number", "int64"),
        ""
      );
    }
    if (includeMutedHostsData !== undefined) {
      requestContext.setQueryParam(
        "include_muted_hosts_data",
        ObjectSerializer.serialize(includeMutedHostsData, "boolean", ""),
        ""
      );
    }
    if (includeHostsMetadata !== undefined) {
      requestContext.setQueryParam(
        "include_hosts_metadata",
        ObjectSerializer.serialize(includeHostsMetadata, "boolean", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async muteHost(
    hostName: string,
    body: HostMuteSettings,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'hostName' is not null or undefined
    if (hostName === null || hostName === undefined) {
      throw new RequiredError("hostName", "muteHost");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "muteHost");
    }

    // Path Params
    const localVarPath = "/api/v1/host/{host_name}/mute".replace(
      "{host_name}",
      encodeURIComponent(String(hostName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v1.HostsApi.muteHost")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "HostMuteSettings", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async unmuteHost(
    hostName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'hostName' is not null or undefined
    if (hostName === null || hostName === undefined) {
      throw new RequiredError("hostName", "unmuteHost");
    }

    // Path Params
    const localVarPath = "/api/v1/host/{host_name}/unmute".replace(
      "{host_name}",
      encodeURIComponent(String(hostName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v1.HostsApi.unmuteHost")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class HostsApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getHostTotals
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getHostTotals(response: ResponseContext): Promise<HostTotals> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: HostTotals = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostTotals",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostTotals;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: HostTotals = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostTotals",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostTotals;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listHosts
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listHosts(response: ResponseContext): Promise<HostListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: HostListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostListResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: HostListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to muteHost
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async muteHost(response: ResponseContext): Promise<HostMuteResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: HostMuteResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostMuteResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostMuteResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: HostMuteResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostMuteResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostMuteResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to unmuteHost
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async unmuteHost(
    response: ResponseContext
  ): Promise<HostMuteResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: HostMuteResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostMuteResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostMuteResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: HostMuteResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "HostMuteResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as HostMuteResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface HostsApiGetHostTotalsRequest {
  /**
   * Number of seconds from which you want to get total number of active hosts.
   * @type Int64Input
   */
  from?: Int64Input;
}

export interface HostsApiListHostsRequest {
  /**
   * String to filter search results. A filter is one or more terms separated by spaces or commas.
   * A host must match every term. Prefix a term with `!` to exclude matching hosts.
   *
   * Term types:
   * - `<text>`: Partial, case-insensitive match against hostname, alias, AWS ID, AWS name, tags, apps, and
   *   Agent metadata. Text of fewer than 3 characters only matches only a field whose value is exactly that text.
   * - `tag:<key>:<value>`: Exact match on a tag, for example `tag:env:prod`.
   * - `field:apps:<app>`: Exact match on an app name, for example `field:apps:nginx`.
   * - `field:metadata_agent_version:<value>`, `field:metadata_machine:<value>`,
   *   `field:metadata_platform:<value>`, `field:metadata_processor:<value>`: Exact match on that metadata field.
   * - `exists:tag:<key>` or `exists:field:<field>`: Match hosts that have the tag key or a non-empty value
   *   for the field, for example `exists:tag:env` or `exists:field:metadata_platform`.
   * - `exact:<value>`: Whole-value, case-sensitive match. The entire value of at least one of these fields
   *   must equal `<value>`: host name (`host_name`, `name`), `aliases`, `aws_id`, `aws_name`, `apps`, `tags`,
   *   and the agent metadata fields (`agent_version`, `machine`, `platform`, `processor`). Use it instead of
   *   plain text when you need a full name rather than a partial match, for example `exact:web-01` matches
   *   `web-01` but not `web-010` or `web-01-canary`. If `<value>` contains a colon, such as
   *   `exact:env:prod`, it is matched against tags only.
   *
   * Boolean operators (`AND`, `OR`, `NOT`) and `*` wildcards are not supported.
   * @type string
   */
  filter?: string;
  /**
   * Sort hosts by this field. Options include `name`, `aws_id`, `aws_name`, `up`, `apps`, `cpu`,
   * `iowait`, and `load`. Unrecognized values default to `cpu`.
   * @type string
   */
  sortField?: string;
  /**
   * Direction of sort. Options include `asc` and `desc`.
   * @type string
   */
  sortDir?: string;
  /**
   * Specify the starting point for the host search results. For example, if you set `count` to 100 and the first 100 results have already been returned, you can set `start` to `101` to get the next 100 results.
   * @type Int64Input
   */
  start?: Int64Input;
  /**
   * Number of hosts to return. Max 1000.
   * @type Int64Input
   */
  count?: Int64Input;
  /**
   * Number of seconds since UNIX epoch from which you want to search your hosts.
   * @type Int64Input
   */
  from?: Int64Input;
  /**
   * Include information on the muted status of hosts and when the mute expires.
   * @type boolean
   */
  includeMutedHostsData?: boolean;
  /**
   * Include additional metadata about the hosts (agent_version, machine, platform, processor, etc.).
   * @type boolean
   */
  includeHostsMetadata?: boolean;
}

export interface HostsApiMuteHostRequest {
  /**
   * Name of the host to mute.
   * @type string
   */
  hostName: string;
  /**
   * Mute a host request body.
   * @type HostMuteSettings
   */
  body: HostMuteSettings;
}

export interface HostsApiUnmuteHostRequest {
  /**
   * Name of the host to unmute.
   * @type string
   */
  hostName: string;
}

export class HostsApi {
  private requestFactory: HostsApiRequestFactory;
  private responseProcessor: HostsApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: HostsApiRequestFactory,
    responseProcessor?: HostsApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new HostsApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new HostsApiResponseProcessor(configuration);
  }

  /**
   * This endpoint returns the total number of active and up hosts in your Datadog account.
   * Active means the host has reported in the past hour, and up means it has reported in the past two hours.
   * @param param The request object
   */
  public getHostTotals(
    param: HostsApiGetHostTotalsRequest = {},
    options?: Configuration
  ): Promise<HostTotals> {
    const requestContextPromise = this.requestFactory.getHostTotals(
      param.from,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getHostTotals(responseContext);
        });
    });
  }

  /**
   * This endpoint allows searching for hosts by name, alias, or tag.
   * Hosts live within the past 3 hours are included by default.
   * Retention is 7 days.
   * Results are paginated with a max of 1000 results at a time.
   * **Note:** If the host is an Amazon EC2 instance, `id` is replaced with `aws_id` in the response.
   * **Note**: To enrich the data returned by this endpoint with security scans, see the new [api/v2/security/scanned-assets-metadata](https://docs.datadoghq.com/api/latest/security-monitoring/#list-scanned-assets-metadata) endpoint.
   * @param param The request object
   */
  public listHosts(
    param: HostsApiListHostsRequest = {},
    options?: Configuration
  ): Promise<HostListResponse> {
    const requestContextPromise = this.requestFactory.listHosts(
      param.filter,
      param.sortField,
      param.sortDir,
      param.start,
      param.count,
      param.from,
      param.includeMutedHostsData,
      param.includeHostsMetadata,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listHosts(responseContext);
        });
    });
  }

  /**
   * Mute a host. **Note:** This creates a [Downtime V2](https://docs.datadoghq.com/api/latest/downtimes/#schedule-a-downtime) for the host.
   * @param param The request object
   */
  public muteHost(
    param: HostsApiMuteHostRequest,
    options?: Configuration
  ): Promise<HostMuteResponse> {
    const requestContextPromise = this.requestFactory.muteHost(
      param.hostName,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.muteHost(responseContext);
        });
    });
  }

  /**
   * Unmutes a host. This endpoint takes no JSON arguments.
   * @param param The request object
   */
  public unmuteHost(
    param: HostsApiUnmuteHostRequest,
    options?: Configuration
  ): Promise<HostMuteResponse> {
    const requestContextPromise = this.requestFactory.unmuteHost(
      param.hostName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.unmuteHost(responseContext);
        });
    });
  }
}
