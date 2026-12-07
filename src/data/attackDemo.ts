import type { WebsiteContent } from '../types';

/** Fictional content for the simulated attack walkthrough. Nothing here is real. */
export const ATTACK_SMS = {
  sender: '+91 00098 76543',
  text: 'Unity Bank ALERT: Unusual login detected. Your account will be BLOCKED in 30 min. Verify now: http://unitybank-secure-verify.example/login',
};

export const ATTACK_FAKE_PAGE: WebsiteContent = {
  kind: 'website',
  url: { text: 'http://unitybank-secure-verify.example/login' },
  secure: false,
  tabTitle: 'Unity Bank – Verify',
  siteName: 'Unity Bank',
  brandColor: '#1d4ed8',
  banner: [{ text: '⚠ Account will be blocked in 30 minutes. Verify now.' }],
  heading: 'Verify your account',
  subheading: [{ text: 'Sign in to stop the block on your account.' }],
  fields: [
    { label: 'Customer ID', sample: 'demo_user_01', type: 'text' },
    { label: 'Password', sample: 'Sample@123', type: 'password' },
  ],
  button: 'SIGN IN (DEMO)',
  footer: [{ text: 'Simulated page created by CLICKWISE for education' }],
};

export const ATTACK_RED_FLAGS = [
  { title: 'Unknown sender', text: 'The SMS came from a personal mobile number, not the bank\'s registered sender ID.' },
  { title: 'Panic & deadline', text: '"BLOCKED in 30 min" is designed to make you hurry.' },
  { title: 'Look-alike link', text: 'unitybank-secure-verify.example is NOT unitybank.example. Extra words = different website.' },
  { title: 'No padlock', text: 'The page used http:// and showed "Not secure". (A padlock alone still would not prove it is real.)' },
  { title: 'Second request for an OTP', text: 'The fake page asked for an OTP — which the real bank had just sent because the ATTACKER was logging in.' },
];

export const ATTACK_DEFENCES = [
  'Never log in through a link in an SMS, email or chat. Open the official app or type the address yourself.',
  'Read the domain carefully — right to left, up to the first "/".',
  'Never share or type an OTP you did not expect. Read what the OTP message says it is for.',
  'Use two-step verification and different passwords for important accounts.',
  'If you entered details: change your password from the official app, tell a parent, and contact the bank using its official number.',
  'If money is lost: call the National Cyber Crime Helpline 1930 immediately and report at cybercrime.gov.in.',
];
