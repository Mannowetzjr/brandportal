/**
 * Site-wide settings for the brand portal's sign-in and Asset Library.
 * These values are public (they end up in the browser) — never put secrets here.
 */
export default {
  /**
   * Client ID of the "OAuth Single-Page App" credential in Adobe Developer Console
   * (project with the AEM Assets / Dynamic Media with OpenAPI API). Empty = sign-in hidden.
   */
  imsClientId: '',
  /** IMS scopes requested at sign-in; add the scopes listed on the Developer Console credential. */
  imsScope: 'AdobeID,openid,profile,email',
  /** 'prod' or 'stg1' */
  imsEnvironment: 'prod',
  /**
   * URL of the deployed asset-library service (App Builder web action), e.g.
   * https://<namespace>.adobeio-static.net/api/v1/web/brandportal/asset-library
   * A block's own "Endpoint" row overrides this.
   */
  assetService: '',
};
