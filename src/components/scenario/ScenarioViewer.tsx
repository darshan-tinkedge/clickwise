import type { Scenario } from '../../types';
import { EmailView } from './EmailView';
import { SmsView } from './SmsView';
import { UpiView } from './UpiView';
import { WebsiteView } from './WebsiteView';
import { WhatsAppView } from './WhatsAppView';

export function ScenarioViewer({ scenario }: { scenario: Scenario }) {
  const c = scenario.content;
  switch (c.kind) {
    case 'sms':
      return <SmsView c={c} />;
    case 'whatsapp':
      return <WhatsAppView c={c} />;
    case 'email':
      return <EmailView c={c} />;
    case 'website':
      return <WebsiteView c={c} />;
    case 'upi':
      return <UpiView c={c} />;
  }
}
