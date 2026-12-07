import type { InputType, RiskCategory } from '../types';

/** Fictional sample messages for the Threat Analyzer demo buttons. */
export interface SampleMessage {
  id: string;
  label: string;
  inputType: InputType;
  sender?: string;
  text: string;
  expected: Exclude<RiskCategory, 'inconclusive'>;
}

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: 'bank-kyc',
    label: 'Bank KYC SMS',
    inputType: 'sms',
    sender: '+91 00098 76543',
    text: 'Dear Customer, your Unity Bank account will be BLOCKED today due to pending KYC. Update PAN immediately at http://unitybank-kyc-verify.example/login and share the OTP received to confirm.',
    expected: 'phishing',
  },
  {
    id: 'parcel',
    label: 'Parcel fee SMS',
    inputType: 'sms',
    sender: '+91 00012 34567',
    text: 'SwiftParcel: Your parcel is on hold due to incomplete address. Pay ₹25 redelivery fee within 2 hours: http://swiftparcel-delivery-hold.example/pay',
    expected: 'phishing',
  },
  {
    id: 'lottery',
    label: 'Lottery WhatsApp',
    inputType: 'whatsapp',
    sender: '+1 (202) 555-0147',
    text: 'CONGRATULATIONS!!! Your number has WON ₹25,00,000 in Mega Lucky Draw. Pay processing fee ₹8,500 and send the OTP to claim your prize. Reply within 1 hour!',
    expected: 'phishing',
  },
  {
    id: 'job',
    label: 'Fake job offer',
    inputType: 'whatsapp',
    sender: '+91 00045 67890',
    text: 'Part-time job! Earn ₹15,000 per day by liking videos. No experience needed. Pay ₹2,000 registration fee to start. Join: bit.ly/task-job — only 5 seats left!',
    expected: 'phishing',
  },
  {
    id: 'school-email',
    label: 'Exam email (.exe)',
    inputType: 'email',
    sender: 'examcell@greenfie1d-school.example',
    text: 'From: examcell@greenfie1d-school.example\nSubject: URGENT – Revised Hall Ticket\n\nDear Student, open the attached Hall_Ticket_2026.pdf.exe and log in at http://greenfie1d-school.example/hallticket within 12 hours. Greenfield Public School.',
    expected: 'phishing',
  },
  {
    id: 'suspicious-url',
    label: 'Odd URL only',
    inputType: 'url',
    text: 'http://secure-account-update.example/verify',
    expected: 'suspicious',
  },
  {
    id: 'mild',
    label: 'Mild promo',
    inputType: 'sms',
    sender: 'AD-SHOPIN',
    text: 'Big Sale is live! Limited time offer: up to 40% off on school bags. Shop at https://shopin.example/sale',
    expected: 'low',
  },
  {
    id: 'genuine-otp',
    label: 'Genuine OTP',
    inputType: 'sms',
    sender: 'VM-UNITYB',
    text: '482913 is your OTP to log in to Unity Bank mobile app. Valid for 5 minutes. Do NOT share this OTP with anyone. Unity Bank never asks for your OTP.',
    expected: 'low',
  },
  {
    id: 'genuine-school',
    label: 'Genuine school notice',
    inputType: 'email',
    sender: 'office@greenfieldschool.example',
    text: 'Dear Students of Class 10, the annual Science Exhibition will be held on 12 December from 9:00 AM in the school auditorium. The schedule is on the notice board. No registration or payment is required.',
    expected: 'low',
  },
];
