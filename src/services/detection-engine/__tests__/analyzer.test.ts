import { describe, expect, it } from 'vitest';
import { analyseMessage } from '../analyzer';
import { parseUrl } from '../url';
import { SAMPLE_MESSAGES } from '../../../data/samples';

const ids = (r: ReturnType<typeof analyseMessage>) => r.indicators.map((i) => i.id);

describe('detection engine', () => {
  it('flags a classic bank KYC phishing SMS as potential phishing', () => {
    const r = analyseMessage(
      'Dear Customer, your SBI account will be blocked today. Update your KYC immediately at http://sbi-kyc-update.xyz/login and share the OTP to verify.',
      { inputType: 'sms', sender: '+91 98XXX 12345' },
    );
    expect(r.category).toBe('phishing');
    expect(r.score).toBeGreaterThanOrEqual(60);
    expect(ids(r)).toEqual(expect.arrayContaining(['suspicious_url', 'misleading_domain', 'threat_language', 'credential_request']));
  });

  it('treats a genuine OTP delivery SMS as low risk', () => {
    const r = analyseMessage('482913 is your OTP to log in to Unity Bank mobile app. Valid for 5 minutes. Do NOT share this OTP with anyone. Unity Bank never asks for your OTP.', { inputType: 'sms', sender: 'VM-UNITYB' });
    expect(r.category).toBe('low');
    expect(ids(r)).not.toContain('credential_request');
    expect(r.reassurances.length).toBeGreaterThan(0);
  });

  it('treats a calm genuine school notice as low risk', () => {
    const r = analyseMessage('Dear Students, the Science Exhibition will be held on 12 December in the auditorium. The schedule is on the notice board. No registration or payment is required.', { inputType: 'email' });
    expect(r.category).toBe('low');
  });

  it('detects URL shorteners', () => {
    const r = analyseMessage('Check this out bit.ly/3xYz12', { inputType: 'whatsapp' });
    expect(ids(r)).toContain('url_shortener');
  });

  it('detects sub-domain brand tricks in URL mode', () => {
    const r = analyseMessage('https://unitybank.kyc-update.example', { inputType: 'url' });
    expect(ids(r)).toContain('misleading_domain');
  });

  it('detects look-alike domains', () => {
    const r = analyseMessage('Login at http://amaz0n-offers.top/login now', { inputType: 'sms' });
    expect(ids(r)).toContain('misleading_domain');
    expect(r.category).not.toBe('low');
  });

  it('detects double-extension attachments', () => {
    const r = analyseMessage('Please open the attached file Hall_Ticket.pdf.exe urgently', { inputType: 'email' });
    expect(ids(r)).toContain('suspicious_attachment');
  });

  it('detects UPI PIN-to-receive tricks', () => {
    const r = analyseMessage('You won cashback of ₹5,000! Enter your UPI PIN to receive the money. Approve the collect request now.', { inputType: 'whatsapp' });
    expect(ids(r)).toEqual(expect.arrayContaining(['payment_request', 'credential_request', 'unrealistic_offer']));
    expect(r.category).toBe('phishing');
  });

  it('returns inconclusive for very short input', () => {
    expect(analyseMessage('hi', { inputType: 'sms' }).category).toBe('inconclusive');
  });

  it('never exceeds 100', () => {
    const r = analyseMessage(
      'URGENT!!! Dear customer CONGRATULATIONS you WON ₹25,00,000 lottery. Your account will be blocked. Pay processing fee ₹999 immediately, share OTP, password, ATM PIN, Aadhaar, bank account number at http://192.168.1.5/claim or bit.ly/abc. Download prize.apk',
      { inputType: 'sms', sender: '+44 7000 000000' },
    );
    expect(r.score).toBe(100);
  });

  it('parses domains correctly', () => {
    const p = parseUrl('https://unitybank.kyc-update.example/path');
    expect(p.baseDomain).toBe('kyc-update.example');
    expect(p.subdomains).toEqual(['unitybank']);
    expect(parseUrl('https://www.scholarships.gov.in/').baseDomain).toBe('scholarships.gov.in');
  });

  it('every sample message lands in its expected category', () => {
    for (const s of SAMPLE_MESSAGES) {
      const r = analyseMessage(s.text, { inputType: s.inputType, sender: s.sender });
      expect({ id: s.id, cat: r.category }).toEqual({ id: s.id, cat: s.expected });
    }
  });
});
