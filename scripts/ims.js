/**
 * Adobe IMS sign-in for portal visitors (Adobe accounts).
 * The IMS library is loaded only when a client ID is configured in portal-config.js.
 */
import config from './portal-config.js';

let ready;

/**
 * Loads and initialises the Adobe IMS library once.
 * @returns {Promise<object|null>} window.adobeIMS, or null when sign-in is not configured
 */
export function initIms() {
  if (ready) return ready;
  if (window.adobeIMS) {
    ready = Promise.resolve(window.adobeIMS);
    return ready;
  }
  if (!config.imsClientId) {
    ready = Promise.resolve(null);
    return ready;
  }
  ready = new Promise((resolve) => {
    const done = (ims) => resolve(ims || null);
    window.adobeid = {
      client_id: config.imsClientId,
      scope: config.imsScope,
      locale: 'en_US',
      environment: config.imsEnvironment,
      autoValidateToken: true,
      onReady: () => done(window.adobeIMS),
      onError: () => done(null),
    };
    const script = document.createElement('script');
    const host = config.imsEnvironment === 'stg1' ? 'auth-stg1.services.adobe.com' : 'auth.services.adobe.com';
    script.src = `https://${host}/imslib/imslib.min.js`;
    script.addEventListener('error', () => done(null));
    document.head.append(script);
    // never block the page if IMS does not answer
    setTimeout(() => done(window.adobeIMS), 10000);
  });
  return ready;
}

/**
 * @returns {Promise<string|null>} the signed-in visitor's access token, or null
 */
export async function getAccessToken() {
  const ims = await initIms();
  if (!ims || !ims.isSignedInUser?.()) return null;
  return ims.getAccessToken?.()?.token || null;
}

export async function signIn() {
  const ims = await initIms();
  ims?.signIn?.();
}

export async function signOut() {
  const ims = await initIms();
  ims?.signOut?.();
}
