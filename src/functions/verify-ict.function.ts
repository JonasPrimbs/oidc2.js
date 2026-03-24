import * as jose from 'jose';

import type { IctPayload, IctVerificationOptions } from '../types';

/**
 * Verifies the provided ICT, ensuring its signature is valid and that it contains the required claims.
 * @param ict The ICT to verify.
 * @param options Verification options.
 * @returns A promise resolving to the result of the ICT verification, including the ICT payload and the resolved key.
 */

export async function verifyIct<PayloadType extends IctPayload>(
  ict: string,
  options: IctVerificationOptions
): Promise<jose.JWTVerifyResult<PayloadType>> {
  // Extract the public key from the ICT
  const unverifiedPayload = jose.decodeJwt<PayloadType>(ict);
  if (!unverifiedPayload?.cnf?.jwk) {
    throw new Error('ICT cnf claim is missing jwk');
  }
  const publicKey = await jose.importJWK(unverifiedPayload.cnf.jwk as jose.JWK);
  // Verify the ICT's signature and JWT claims
  const result = await jose.jwtVerify<PayloadType>(ict, publicKey, options);
  // Verify that the scope claim is present if a scope was requested
  if (options.scope) {
    const tokenScope = result.payload.scope;
    if (!tokenScope) {
      throw new Error('ICT is missing scope claim');
    }
    const tokenScopes = tokenScope.split(' ');
    const requiredScopes = options.scope.split(' ');
    const missingScopes = requiredScopes.filter(scope => !tokenScopes.includes(scope));
    if (missingScopes.length > 0) {
      throw new Error(`ICT is missing required scopes: ${missingScopes.join(', ')}`);
    }
  }
  return result;
}
