// The provider may finish sign-in with a client-side navigation. Keep the
// callback in the partition that holds the state cookie. The server validates
// the transaction, PKCE and nonce.
const isOidcCallback = (url: string, serverUrl: string) => {
  try {
    const target = new URL(url);
    const { searchParams } = target;

    return (
      (target.protocol === 'https:' || target.protocol === 'http:') &&
      target.origin === new URL(serverUrl).origin &&
      target.pathname === '/oidc/callback' &&
      !target.username &&
      !target.password &&
      !target.hash &&
      searchParams.getAll('state').length === 1 &&
      !!searchParams.get('state') &&
      searchParams.getAll('code').length +
        searchParams.getAll('error').length ===
        1 &&
      !!(searchParams.get('code') || searchParams.get('error'))
    );
  } catch {
    return false;
  }
};

export { isOidcCallback };
