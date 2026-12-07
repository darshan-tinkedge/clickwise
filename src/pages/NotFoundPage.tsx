import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="panel grid place-items-center p-16 text-center">
      <div className="font-display text-7xl font-bold text-gradient">404</div>
      <p className="mt-2 text-slate-300">This page does not exist.</p>
      <Button className="mt-6" variant="primary" icon={<Home size={18} />} onClick={() => navigate('/')}>
        Back to home
      </Button>
    </div>
  );
}
