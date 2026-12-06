export const img = (file) => `/images/${file}`;

export const CONSULT_URL = 'https://phenomenalu.clientsecure.me/contact-widget';
export const PORTAL_URL = 'https://phenomenalu.clientsecure.me/';

// Thrizer out-of-network benefits checker (from the live /course page's embed.js data-src)
export const THRIZER_URL = 'https://eligibility.thrizer.com/facility/thrizerBiIRmas?type=iframe';
export const PHONE = '469-830-2848';
export const EMAIL = 'Skye@beplantedabroad.com';

export const ANNOUNCEMENT =
  'I’m currently refreshing the website to better reflect the care and intention behind my work. Thank you for your patience during this update.';

export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Specialties',
    folder: '/new-dropdown',
    children: [
      { label: 'Couples', to: '/services' },
      { label: 'Life Transitions', to: '/lifetransitions' },
      { label: 'Grief + Loss', to: '/new-page-1' },
      { label: 'Expats + Clients Abroad', to: '/expats' },
    ],
  },
  {
    label: 'Resources',
    folder: '/resources',
    children: [{ label: 'FAQs', to: '/course' }],
  },
  { label: 'About', to: '/about' },
];

export const FOOTER_NAV = [
  { label: 'Home', to: '/home' },
  { label: 'About', to: '/about' },
  { label: 'Specialties', to: '/specialties' },
  { label: 'FAQs', to: '/course' },
  { label: 'GetStarted', to: '/getstarted' },
  { label: 'Resources', to: '/resources' },
];

// SimplePractice "Request Appointment" widget (from the original site's button on /getstarted)
export const SP_WIDGET = {
  base: 'https://clientsecure.me',
  scopeId: '78d35532-516c-4677-9a29-ea09303e7e7d',
  scopeUri: 'phenomenalu',
  scopeGlobal: true,
  applicationId: '7c72cb9f9a9b913654bb89d6c7b4e71a77911b30192051da35384b4d0c6d505b',
  type: 'OAR',
};
