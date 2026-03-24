import * as DPoP from 'dpop';

import type { IctResponse } from '../types';

/**
 * Requests an Identity Certification Token (ICT) from the OpenID Provider's token endpoint using a DPoP token for authorization.
 * @param keyPair The DPoP key pair to bind the ICT to.
 * @param dpopToken The DPoP token for authorization.
 * @param tokenEndpoint The OpenID Provider's token endpoint to request the ICT from.
 * @param scope (Optional) scope to request for the ICT.
 * @param audience (Optional) audience to request for the ICT.
 * @param nonce (Optional) nonce for the DPoP proof.
 * @returns A promise resolving to the requested ICT response.
 */

export async function requestIct(
  keyPair: DPoP.KeyPair,
  dpopToken: string,
  tokenEndpoint: string,
  scope?: string,
  audience?: string,
  nonce?: string
): Promise<IctResponse> {
  try {
    // Prepare the token exchange request body
    const body = new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange',
      requested_token_type: 'urn:ietf:params:oauth:token-type:ic_token',
      subject_token: dpopToken,
      subject_token_type: 'urn:ietf:params:oauth:token-type:dpop',
      ...(audience && { audience }),
      ...(scope && { scope })
    });
    // Generate a DPoP proof for the token endpoint
    const dpopProof = await DPoP.generateProof(keyPair, tokenEndpoint, 'POST', nonce);
    // Send a token exchange request to the token endpoint with the DPoP proof
    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `DPoP ${dpopToken}`,
        'DPoP': dpopProof
      },
      body
    });
    // Ensure that response is successful
    if (!response.ok) {
      throw new Error(`Status code: ${response.status}, Message: ${response.statusText}`);
    }
    // Parse the response
    const responseData = await response.json();
    // Return the ICT and parse the expiration date
    return {
      ict: responseData.access_token,
      expirationDate: new Date(Date.now() + responseData.expires_in * 1000),
      scope: responseData.scope ?? undefined,
      audience: responseData.audience ?? undefined,
    };
  } catch (error) {
    throw new Error(`Failed to request ICT: ${error instanceof Error ? error.message : String(error)}`);
  }
}
