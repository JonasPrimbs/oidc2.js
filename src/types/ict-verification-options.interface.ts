import * as jose from 'jose';

export interface IctVerificationOptions extends jose.JWTVerifyOptions {
  /**
   * The audience(s) that the ICT must be issued for. This should match the audience that was requested when obtaining the ICT.
   */
  audience: string | string[];

  /**
   * The issuer(s) that the ICT must be issued by. This should match the issuer of the OpenID Provider that issued the ICT.
   */
  issuer: string | string[];

  /**
   * The scope(s) that the ICT must have. This should match the scope that was requested when obtaining the ICT. If specified, the ICT must contain all of the requested scopes in its scope claim.
   */
  scope?: string;
}
