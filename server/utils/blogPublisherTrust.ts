// This public key trusts only the authenticated Roseberry team app for blog operations.
// The private key stays in that app's Railway secrets. Rotate both together.
export const blogPublisherTrust = {
  "issuer": "https://roseberry-demo-production.up.railway.app",
  "sourceClientId": "d2efaea7-4ab5-4079-bfdf-c6fe1d64ee16",
  "clientId": "c77a0537-c611-4bd0-b027-f1a37719b8eb",
  "publicKey": "-----BEGIN PUBLIC KEY-----\nMIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAshD12V2R/JSOL72KJXl5\n3kXv/UVLjDRZbl43XLOiUHcXYRGV4nedehaVG/R4wRVtF/1OatlI3FDDZSiIGLiz\ncZZ0oLICFAuTvZXq1JNJaTaqdECmQ2iuhFdIuAyqUCBPr+sKwcud97XlqIUoyOEs\nRfZUTBl2N2AfEuWKdKB8NNCx1vfzZFioXvR3Jwy+IaNOBjmnkM0Rrmcejbl0ll0U\nBbm5r23EplF/LC/fKgiPXORSlsV5OLRXlcubEKC8tvjckJ4hN1kwCo9qUTTfniXc\nnyX1hL0eOOOgkniNW3sbIATAsh9q63ePYD9SAHHjrgolslJZzmRV0VY7amE5CMAw\nrBhPSE7LMmY8oVkCnkHZNJ9T5IBR0OISmGZNXl29fJ6TVPTuLB86iFYH/M+5IS0W\nKniBDMXHSnjgydsndMev6CDy3tMcHZp1LmwhndvHPipPgFl8SSHeg+NGG3Eb41sB\nPr3t1yYMHb9GohTm+32Fi3GEvPsZ/DcseZnFD0Vf7Z1zAgMBAAE=\n-----END PUBLIC KEY-----\n"
} as const
