/**
 * SimplePractice booking / contact widget (SPWidget) — de-minified for reading.
 *
 * This is the script the original Squarespace site loads to open the
 * "Request a Consultation" form (phenomenalu.clientsecure.me) as a full-screen
 * modal overlay instead of a new tab.
 *
 * Behaviour is unchanged from the minified original; only formatting and
 * variable names were changed. (The pasted source was missing the opening
 * "(" of the IIFE; it is restored here.)
 *
 * How it is used on a page:
 *   <a href="https://phenomenalu.clientsecure.me"
 *      data-spwidget-scope-id="..."
 *      data-spwidget-scope-uri="phenomenalu"
 *      data-spwidget-application-id="..."
 *      data-spwidget-contact          <- present = contact form, absent = appointment request
 *      data-spwidget-autobind>Request a Consultation</a>
 */
(() => {
  // Params forwarded when the page sets window.SPWidgetRedirect (see _iframeURL).
  const REDIRECT_PARAM_WHITELIST = [
    'channel', 'mld', 'officeId', 'searchByOffice', 'referenceId', 'coveredSessions',
    'clinicianId', 'selectedSlot', 'clientType',
    'firstName', 'lastName', 'email', 'birthDate', 'phoneNumber',
    'otherFirstName', 'otherLastName', 'otherEmail', 'otherBirthDate', 'otherPhoneNumber',
    'trackingSource', 'linkSource', 'addMessage', 'reorderedNav',
    'addReasonsForVisit', 'addReasonsForVisitFlag', 'anonymousId', 'spref', 'locale',
    'marketingClickIds', 'source', 'therapyfinderFlow', 'datagrailConsentPreferences',
  ];

  // Only postMessage events from these origins are trusted.
  const TRUSTED_ORIGIN =
    /^https?:\/\/(\S*\.)?(\S*\-)?(localhost|simplepractice\.local|client-portal\.local|clientsecure\.me|clientsite\.me)(:[0-9]{2,5})?$/i;

  const WIDGET_CSS = `
  .spwidget--no-scroll {
    overflow: hidden !important;
  }

  /* height:auto overrides hosts like Therapy Finder (html,body{height:100%}) that would
     otherwise clip to one viewport and show a blank page behind the overlay. */
  body.spwidget--scroll-locked {
    position: fixed;
    width: 100%;
    left: 0;
    right: 0;
    height: auto !important;
    min-height: 100%;
  }

  .spwidget--overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 999999998;
    background: rgba(19, 25, 28, .5);
    animation: fadeIn .3s ease-in-out;
  }

  .spwidget--preload {
    display: none;
  }

  .spwidget--scroller {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 999999999;
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .spwidget--scroller iframe {
    transform: scale(1) translate3d(0, 0, 0);
    animation: fadeInWidget .45s ease-in-out;
  }

  @keyframes fadeIn {
    0%   { opacity: 0; }
    100% { opacity: 1; }
  }

  @keyframes fadeInWidget {
    0% {
      opacity: 0;
      transform: scale(.75) translate3d(0, 100%, 0);
    }
    100% {
      opacity: 1;
      transform: scale(1) translate3d(0, 0, 0);
    }
  }
`;

  window.SPWidget = class {
    /** @param {HTMLElement} node  container div the iframe is placed in */
    constructor(node) {
      this.node = node;
      this._onMessage = this._onMessage.bind(this);
      this._close = this._close.bind(this);
      this._insertCss(WIDGET_CSS);
      this._listen();
      this._callbacks = {};
    }

    init(options) {
      this._contact = options.contact;
      this._scopeUri = options.scopeUri;
      delete options.scopeUri;
      this._fullScreen = options.appearance && options.appearance.fullScreen;

      this._callbacks.onOpen = options.onOpen;
      this._callbacks.onAppointmentRequest = options.onAppointmentRequest;
      this._callbacks.onContactFormSubmitted = options.onContactFormSubmitted;

      // Full-screen widgets stay hidden until reveal() is called.
      if (this._fullScreen) this.node.classList.add('spwidget--preload');

      this._currentIframeUrl = this._iframeURL(options);
      if (this.iframe) {
        this.iframe.setAttribute('src', this._currentIframeUrl);
      } else {
        this._insertIframe(this._currentIframeUrl);
      }
    }

    /** Show the widget (called when the bound link is clicked). */
    reveal(overlayOptions) {
      if (this._contact) {
        this.iframe.contentWindow.postMessage(
          { scope: 'client-portal-origin-to-iframe', action: 'reveal' },
          '*'
        );
      }
      if (this._fullScreen) {
        this._initOverlay(overlayOptions);
        this.node.classList.remove('spwidget--preload');
      }
      this._performCallback('onOpen');
    }

    _listen() {
      window.addEventListener('message', this._onMessage, false);
    }

    /** Messages sent from inside the iframe. */
    _onMessage(event) {
      if (!TRUSTED_ORIGIN.test(event.origin)) return;

      const { data } = event;
      const { action, params } = data;
      if (data.scope !== 'client-portal-iframe-to-origin') return;

      switch (action) {
        case 'height': {
          if (data.height === 0) return;
          const { top, height, marginTop } = this._positionAttributes(data.height);
          this.iframe.style.top = `${top}%`;
          this.iframe.style.height = `${height}px`;
          this.iframe.style.marginTop = `${marginTop}px`;
          break;
        }
        case 'scrollTop':
          this.node.scrollTop = event.data.top;
          break;
        case 'close':
          this._close();
          break;
        case 'appointmentRequested':
          this._performCallback('onAppointmentRequest', params);
          break;
        case 'contactFormSubmitted':
          this._performCallback('onContactFormSubmitted', params);
          break;
      }
    }

    /** Dim the page, lock scrolling and turn the container into a scrollable modal. */
    _initOverlay({ postponeCloseEventListeners } = {}) {
      this._savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;

      document.querySelector('html').classList.add('spwidget--no-scroll');
      document.querySelector('body').classList.add('spwidget--no-scroll');
      document.body.classList.add('spwidget--scroll-locked');
      document.body.style.top = `-${this._savedScrollY}px`;

      this.overlay = this.node.parentNode.insertBefore(document.createElement('div'), this.node);
      this.overlay.classList.add('spwidget--overlay');
      if (!postponeCloseEventListeners) this.overlay.addEventListener('click', this._close);

      this.node.classList.add('spwidget--scroller');
      if (!postponeCloseEventListeners) this.node.addEventListener('click', this._close);
    }

    addCloseEventListeners() {
      this.overlay?.addEventListener('click', this._close);
      this.node?.addEventListener('click', this._close);
    }

    /** Hide the modal, restore page scroll position, reload the iframe for next time. */
    _close() {
      this.node.classList.remove('spwidget--scroller');
      this.node.classList.add('spwidget--preload');
      this.overlay?.parentNode?.removeChild(this.overlay);

      document.querySelector('html').classList.remove('spwidget--no-scroll');
      document.querySelector('body').classList.remove('spwidget--no-scroll');
      document.body.classList.remove('spwidget--scroll-locked');
      document.body.style.top = '';

      if (typeof this._savedScrollY === 'number') {
        window.scrollTo(0, this._savedScrollY);
        this._savedScrollY = undefined;
      }

      this._resetFrame();
      this.cleanupListeners();
    }

    /** Detach and re-attach the iframe so the form starts fresh. */
    _resetFrame() {
      try {
        const parent = this.iframe.parentNode;
        parent.removeChild(this.iframe);
        this.iframe.setAttribute('src', this._currentIframeUrl);
        parent.appendChild(this.iframe);
      } catch (err) {
        // ignore
      }
    }

    /** {a: 1, b: {x: 2}, c: null} -> "a=1&b=%7B%22x%22%3A2%7D" (falsy values dropped) */
    _serializeParams(params) {
      return Object.keys(params)
        .map((key) => {
          const encodedKey = encodeURIComponent(key);
          let value = params[key];
          if (!value) return undefined;
          if (typeof params[key] === 'object') value = JSON.stringify(params[key]);
          return `${encodedKey}=${encodeURIComponent(value)}`;
        })
        .filter(Boolean)
        .join('&');
    }

    _iframeURL(options) {
      // Optional override: send only whitelisted params to a custom redirect URL.
      if (window.SPWidgetRedirect) {
        let query = this._serializeParams(this._reduceParams(options));
        query = query ? `&${query}` : '';
        return `${window.SPWidgetRedirect}${query}`;
      }

      // Default: https://<scopeUri>.clientsecure.me/widget-redirect?...
      let base = window.SPWidgetBase;
      if (this._scopeUri && this._scopeUri.length > 0) {
        const parts = window.SPWidgetBase.split('://'); // ["https", "clientsecure.me"]
        parts.splice(1, 0, `${this._scopeUri}.`);
        parts.splice(1, 0, '://');
        base = parts.join(''); // "https://phenomenalu.clientsecure.me"
      }
      return `${base}/widget-redirect?${this._serializeParams(options)}`;
    }

    _reduceParams(options) {
      return REDIRECT_PARAM_WHITELIST.reduce((acc, key) => {
        acc[key] = options[key];
        return acc;
      }, {});
    }

    /** Small screens get a full-viewport iframe instead of a centered dialog. */
    _isFullHeight() {
      return this._contact
        ? window.innerHeight < 700 && this._fullScreen
        : window.innerWidth < 1001 && this._fullScreen;
    }

    _positionAttributes(requestedHeight) {
      let height = requestedHeight;

      if (this._isFullHeight()) {
        if (navigator.userAgent.match(/(iPod|iPhone|iPad)/)) {
          const zoom = document.documentElement.clientWidth / window.innerWidth;
          height = window.innerHeight * zoom;
        } else {
          height = window.innerHeight;
        }
      } else {
        const maxHeight = this._contact ? 700 : 640;
        height = Math.min(height, maxHeight);
      }

      // Centered dialog: top 50% with a negative margin of half the height.
      let top = 50;
      let marginTop = -height / 2;
      if (!(this._fullScreen && !this._isFullHeight())) {
        top = 0;
        marginTop = 0;
      }
      return { top, height, marginTop };
    }

    _insertIframe(src) {
      const { top, height, marginTop } = this._positionAttributes(this._contact ? 700 : 640);

      this.iframe = document.createElement('iframe');
      this.iframe.setAttribute('class', 'widget-iframe');
      this.iframe.setAttribute('src', src);
      this.iframe.setAttribute('frameBorder', '0');
      this.iframe.setAttribute('allowtransparency', 'true');
      this.iframe.setAttribute('allow', 'geolocation');
      this.iframe.setAttribute(
        'style',
        [
          'display: block',
          'position: relative',
          `top: ${top}%`,
          'width: 100%',
          `max-width: ${this._contact ? 720 : 1001}px`,
          `height: ${height}px`,
          'margin: 0 auto',
          `margin-top: ${marginTop}px`,
        ].join('; ')
      );
      this.iframe.setAttribute('title', this._contact ? 'Send message' : 'Request an Appointment');
      this.node.appendChild(this.iframe);
    }

    /** Inject the widget stylesheet once per page. */
    _insertCss(css) {
      if (document.querySelector('#spwidget-css')) return;
      const style = document.createElement('style');
      style.id = 'spwidget-css';
      if (style.styleSheet) {
        style.styleSheet.cssText = css; // old IE
      } else {
        style.appendChild(document.createTextNode(css));
      }
      document.head.appendChild(style);
    }

    _performCallback(name, args = {}) {
      const callback = this._callbacks[name];
      if (typeof callback === 'function') callback(args);
    }

    cleanupListeners() {
      this.overlay?.removeEventListener('click', this._close);
      this.node?.removeEventListener('click', this._close);
    }
  };

  window.SPWidgetInstances ||= {};

  // Outside the "test" env, always point at production.
  // (The minified original contains `"true"==='false' && window.SPWidgetBase`, a build-time
  //  constant that is always false, so this is the only branch that matters.)
  if (window.railsEnv !== 'test') {
    window.SPWidgetBase = 'https://clientsecure.me';
  }

  /**
   * Find every element with [data-spwidget-autobind], create one widget instance per
   * (scope, type, clinician), and make clicking the element open it.
   *
   * @param {(event: MouseEvent, info: {widgetType: string|null}) => void} [onClick]
   */
  window.spWidgetAutoBind = function (onClick) {
    if (typeof document === 'undefined') return;

    document.querySelectorAll('[data-spwidget-autobind]').forEach(function (el) {
      const attr = (name) => el.getAttribute(`data-spwidget-${name}`);

      const scopeId = attr('scope-id');
      const scopeUri = attr('scope-uri');
      const scopeGlobal = el.hasAttribute('data-spwidget-scope-global');
      const applicationId = attr('application-id');
      const channel = attr('channel');
      const searchByOffice = attr('search-by-office');
      const officeId = attr('office-id');
      const referenceId = attr('reference-id');
      const coveredSessions = attr('covered-sessions');
      const mld = attr('mld');
      const clinicianId = attr('clinician-id');
      const cptCodeId = attr('cpt-code-id');
      const selectedSlot = attr('selected-slot');
      const clientType = attr('client-type');
      const firstName = attr('first-name');
      const lastName = attr('last-name');
      const email = attr('email');
      const phoneNumber = attr('phone-number');
      const birthDate = attr('birth-date');
      const otherFirstName = attr('other-first-name');
      const otherLastName = attr('other-last-name');
      const otherEmail = attr('other-email');
      const otherPhoneNumber = attr('other-phone-number');
      const otherBirthDate = attr('other-birth-date');
      const contact = el.hasAttribute('data-spwidget-contact');
      const widgetType = attr('type');

      const kind = contact ? 'contact' : 'appointment';
      const instanceKey = clinicianId
        ? `${scopeId}-${kind}-${clinicianId}`
        : `${scopeId}-${kind}`;

      if (!(scopeId && applicationId)) return;

      if (!window.SPWidgetInstances[instanceKey]) {
        const container = document.body.appendChild(document.createElement('div'));
        window.SPWidgetInstances[instanceKey] = new window.SPWidget(container);

        // Cookie-consent value from DataGrail, if present ("datagrail_consent_preferences=" is 30 chars).
        const datagrailConsentPreferences =
          document.cookie
            .split('; ')
            .find((c) => c.startsWith('datagrail_consent_preferences='))
            ?.slice(30) ?? null;

        window.SPWidgetInstances[instanceKey].init({
          scopeId,
          scopeUri,
          scopeGlobal,
          applicationId,
          channel,
          searchByOffice,
          officeId,
          referenceId,
          coveredSessions,
          mld,
          appearance: { fullScreen: true },
          clinicianId,
          cptCodeId,
          selectedSlot,
          clientType,
          firstName,
          lastName,
          email,
          birthDate,
          phoneNumber,
          otherFirstName,
          otherLastName,
          otherEmail,
          otherBirthDate,
          otherPhoneNumber,
          contact,
          datagrailConsentPreferences,
        });
      }

      el.onclick = function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();
        window.SPWidgetInstances[instanceKey].reveal();
        try {
          onClick?.(event, { widgetType });
        } catch (err) {
          // ignore errors from the caller's callback
        }
      };
    });
  };

  window.spWidgetAutoBind();
})();
