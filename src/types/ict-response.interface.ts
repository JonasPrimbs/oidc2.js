export interface IctResponse {
  /**
   * The Identity Certification Token.
   */
  ict: string;

  /**
   * The expiration date of the ICT.
   */
  expirationDate: Date;

  /**
   * The scope of the ICT.
   */
  scope?: string;

  /**
   * The audience of the ICT.
   */
  audience?: string;
}
