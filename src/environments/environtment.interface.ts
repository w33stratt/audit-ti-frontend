export interface EnvironmentInterface {
    /**
   * Define application mode. set true for production mode
   *
   */
   production: boolean;

   /**
   * Define API Call for take data thorugh Rest API
   * @example https://api.hostname.com/api
   */
    API_BASE_URL: string;
    mediaUrl: string;
    mediaUrlV2: string;
    soeUrl: string;
    notifUrl: string;
    reviewUrl: string;

    /**
    * Define API KEY for API Call
    * @example https://api.hostname.com/api
    */
    soeApiKey: string;
    BASE_URL_API_KEY: string;
    mediaApiKey: string;
    reviewApiKey: string;

    /**
    * Define local key for encryption
    * @example 'your_s4lt_h3r3'
    */
    localKey: string;

    /**
    * Define API Call for Authentication Server
    * @example https://api.hostname.com/auth
    */
    keycloakUrl: string;

    /**
    * Define Client ID for OAuth2 
    * @example 'audit-ti-web'
    */
    keycloakClientId: string;

    /**
    * Define realm for your app
    * @example 'audit-ti'
    */
    realm: string;
}
