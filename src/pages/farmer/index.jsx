import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { Sprout, Wheat, UserCheck, Tractor, ArrowLeft } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const roleInfo = {
  owner: { label: 'Owner-Farmer', icon: Tractor, color: 'brand' },
  renter: { label: 'Renter-Farmer', icon: Wheat, color: 'terracotta' },
  agent: { label: 'Daily-Wage Agent', icon: UserCheck, color: 'info' },
};

export default function FarmerPortalStub() {
  const { user, role, logout } = useAuth();
  const info = roleInfo[role] || roleInfo.owner;
  const Icon = info.icon;

  return (
    <div className="stub-page">
      <div className="stub-container">
        <Card padding="lg" className="stub-card">
          <div className="stub-icon-area">
            <Sprout size={64} strokeWidth={1.5} />
          </div>
          <Badge variant={info.color} size="lg">
            <Icon size={18} /> {info.label}
          </Badge>
          <h1 className="stub-title">Farmer Portal</h1>
          <p className="stub-subtitle">Coming in Step 3</p>
          {user && (
            <p className="stub-user-info">
              Logged in as <strong>{user.name}</strong> ({role})
            </p>
          )}
          <p className="stub-desc">
            This portal will include insurance applications, crop timeline, photo uploads,
            3D crop explorer, and community features — tailored to your role.
          </p>
          <div className="stub-actions">
            <Button variant="secondary" icon={ArrowLeft} onClick={() => window.history.back()}>
              Go Back
            </Button>
            <Link to="/">
              <Button variant="primary" icon={Sprout}>
                Home
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
