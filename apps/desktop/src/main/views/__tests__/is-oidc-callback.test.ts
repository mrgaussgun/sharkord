import { describe, expect, test } from 'bun:test';
import { isOidcCallback } from '../is-oidc-callback';

const server = 'https://chat.example.com';
const callback = `${server}/oidc/callback`;
const query = '?state=abc&code=xyz';

describe('OIDC callback navigation', () => {
  test('keeps a provider redirect in the configured server view', () => {
    expect(isOidcCallback(callback + query, server)).toBe(true);
    expect(
      isOidcCallback(`${callback}?error=access_denied&state=abc`, server)
    ).toBe(true);
  });

  test.each([
    'not a URL',
    server + '/other' + query,
    callback + '/extra' + query,
    'https://chat.example.com.invalid/oidc/callback' + query,
    'https://chat.example.com:8443/oidc/callback' + query,
    'http://chat.example.com/oidc/callback' + query,
    'https://user@chat.example.com/oidc/callback' + query,
    callback + query + '#fragment',
    callback + '?code=xyz',
    callback + '?state=abc',
    callback + '?state=&code=xyz',
    callback + query + '&state=other',
    callback + query + '&error=access_denied',
    callback + query + '&code=other'
  ])('does not make a navigation exception for %s', (url) => {
    expect(isOidcCallback(url, server)).toBe(false);
  });
});
