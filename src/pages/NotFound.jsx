import { Link } from 'react-router-dom';
import { Sprout, ArrowLeft } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="stub-page">
      <div className="stub-container">
        <Card padding="lg" className="stub-card">
          <div className="stub-icon-area">
            <Sprout size={64} strokeWidth={1.5} />
          </div>
          <h1 className="stub-title">404</h1>
          <p className="stub-subtitle">Page Not Found</p>
          <p className="stub-desc">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="stub-actions">
            <Link to="/">
              <Button variant="primary" size="lg" icon={ArrowLeft}>
                Back to Home
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
