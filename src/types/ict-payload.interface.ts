import * as jose from 'jose';

/**
 * ICT (Identity Claims Token) Payload extending JWT Payload
 *
 * Represents the claims contained within an ICT JWT token, including standard JWT claims
 * and additional OpenID Connect identity claims for user information.
 *
 * @see {@link https://www.rfc-editor.org/rfc/rfc7519 RFC7519} - JSON Web Token (JWT)
 * @see {@link https://openid.net/specs/openid-connect-core-1_0.html OpenID Connect Core 1.0}
 */
export interface IctPayload extends jose.JWTPayload {
  /**
   * ICT Issuer
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.1 RFC7519#section-4.1.1}
   */
  iss: string;

  /**
   * ICT Subject
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.2 RFC7519#section-4.1.2}
   */
  sub?: string;

  /**
   * ICT Audience
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.3 RFC7519#section-4.1.3}
   */
  aud: string | string[];

  /**
   * ICT JWT ID
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.7 RFC7519#section-4.1.7}
   */
  jti?: string;

  /**
   * ICT Not Before
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.5 RFC7519#section-4.1.5}
   */
  nbf?: number;

  /**
   * ICT Expiration Time
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.4 RFC7519#section-4.1.4}
   */
  exp: number;

  /**
   * ICT Issued At
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc7519#section-4.1.6 RFC7519#section-4.1.6}
   */
  iat: number;

  /**
   * The user's full name.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  name?: string;

  /**
   * The user's given name(s) or first name(s).
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  given_name?: string;

  /**
   * The user's surname(s) or last name(s).
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  family_name?: string;

  /**
   * The user's middle name(s).
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  middle_name?: string;

  /**
   * The user's casual name that may or may not be the same as the given_name.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  nickname?: string;

  /**
   * The user's preferred username, which may be unique to the end-user.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  preferred_username?: string;

  /**
   * URL of the user's profile page.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  profile?: string;

  /**
   * URL of the user's profile picture.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  picture?: string;

  /**
   * URL of the user's web page or blog.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  website?: string;

  /**
   * The user's email address.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  email?: string;

  /**
   * Indicates whether the user's email address has been verified.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  email_verified?: boolean;

  /**
   * The user's gender.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  gender?: string;

  /**
   * The user's birth date in YYYY-MM-DD format.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  birthdate?: string;

  /**
   * The user's time zone in IANA Time Zone Database format (e.g., "Europe/Vienna").
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  zoneinfo?: string;

  /**
   * The user's preferred language in BCP 47 format (e.g., "de", "en-US").
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  locale?: string;

  /**
   * The user's telephone number.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  phone_number?: string;

  /**
   * Indicates whether the user's phone number has been verified.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  phone_number_verified?: boolean;

  /**
   * The user's preferred postal address.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  address?: {
    /**
     * The street address component.
     */
    street_address?: string;

    /**
     * The locality or city component.
     */
    locality?: string;

    /**
     * The region or state component.
     */
    region?: string;

    /**
     * The postal code or zip code component.
     */
    postal_code?: string;

    /**
     * The country component.
     */
    country?: string;

    /**
     * The full formatted address.
     */
    formatted?: string;
  };

  /**
   * The time the user's information was last updated in seconds since Unix epoch.
   *
   * @see {@link https://openid.net/specs/openid-connect-core-1_0.html#StandardClaims OpenID Connect Standard Claims}
   */
  updated_at?: number;

  /**
   * The scope of the ICT, representing the permissions or access rights granted by the token.
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc6749#section-3.3 RFC6749#section-3.3}
   */
  scope?: string;

  /**
   * Confirmation (cnf) Claim for DPoP
   *
   * Contains a confirmation method that associates the ICT with a DPoP proof JWT.
   * The cnf claim structure includes a jwk (JWK) that corresponds to the
   * public key used to sign DPoP proofs.
   *
   * @see {@link https://www.rfc-editor.org/rfc/rfc9449 RFC9449 - OAuth 2.0 Demonstrating Proof-of-Possession DPoP}
   */
  cnf: {
    /**
     * JWK (JSON Web Key) - The JSON Web Key that corresponds to the DPoP public key.
     *
     * @see {@link https://www.rfc-editor.org/rfc/rfc9449#section-4.3 RFC9449#section-4.3}
     */
    jwk: jose.JWK;
  };

  /**
   * Any other JWT Claim Set member not explicitly defined.
   */
  [propName: string]: unknown;
}
