import { User, MapPin, Building2, CreditCard, ShieldCheck, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFarmerIdForUser, farmerProfiles } from '../../data/farmerMockData';
import { farmers } from '../../data/mockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function FarmerProfile() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const farmerId = getFarmerIdForUser(user?.username);
  const farmer = farmers.find(f => f.farmerId === farmerId);
  const profile = farmerProfiles[farmerId];

  if (!farmer) {
    return (
      <div className="farmer-page-empty">
        <User size={64} strokeWidth={1.2} />
        <h2>Profile not found</h2>
      </div>
    );
  }

  return (
    <div className="farmer-profile">
      {/* ── Personal Info ── */}
      <Card padding="lg" className="farmer-profile__section">
        <h2 className="farmer-card-title">
          <User size={22} /> {t.profile.personalInfo}
        </h2>
        <div className="farmer-profile__grid">
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.name}</span>
            <span className="farmer-detail-value">{farmer.name}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.contact}</span>
            <span className="farmer-detail-value">{farmer.contact}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.village}</span>
            <span className="farmer-detail-value">{farmer.village}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.district}</span>
            <span className="farmer-detail-value">{farmer.district}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.state}</span>
            <span className="farmer-detail-value">{farmer.state}</span>
          </div>
        </div>
      </Card>

      {/* ── Land Details ── */}
      <Card padding="lg" className="farmer-profile__section">
        <h2 className="farmer-card-title">
          <MapPin size={22} /> {t.profile.landDetails}
        </h2>
        <div className="farmer-profile__grid">
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.landNumber}</span>
            <span className="farmer-detail-value">{farmer.landNumber}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.landId}</span>
            <span className="farmer-detail-value">{farmer.landId}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.landArea}</span>
            <span className="farmer-detail-value">{farmer.landArea} acres</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.profile.landLocation}</span>
            <span className="farmer-detail-value">{farmer.landLocation}</span>
          </div>
        </div>
      </Card>

      {/* ── Bank Details ── */}
      {profile && (
        <Card padding="lg" className="farmer-profile__section">
          <h2 className="farmer-card-title">
            <CreditCard size={22} /> {t.profile.bankDetails}
          </h2>
          <div className="farmer-profile__grid">
            <div className="farmer-detail-row">
              <span className="farmer-detail-label">{t.profile.bankName}</span>
              <span className="farmer-detail-value">{profile.bankName}</span>
            </div>
            <div className="farmer-detail-row">
              <span className="farmer-detail-label">{t.profile.accountNumber}</span>
              <span className="farmer-detail-value farmer-detail-value--mono">{profile.accountNumber}</span>
            </div>
            <div className="farmer-detail-row">
              <span className="farmer-detail-label">{t.profile.ifsc}</span>
              <span className="farmer-detail-value farmer-detail-value--mono">{profile.ifsc}</span>
            </div>
          </div>
        </Card>
      )}

      {/* ── ID Verification ── */}
      {profile && (
        <Card padding="lg" className="farmer-profile__section">
          <h2 className="farmer-card-title">
            <ShieldCheck size={22} /> {t.profile.idVerification}
          </h2>
          <div className="farmer-profile__grid">
            <div className="farmer-detail-row">
              <span className="farmer-detail-label">{t.profile.aadhaar}</span>
              <span className="farmer-detail-value farmer-detail-value--mono">{profile.aadhaar}</span>
            </div>
            <div className="farmer-detail-row">
              <span className="farmer-detail-label">{t.insurance.status}</span>
              <Badge
                variant={profile.aadhaarStatus === 'Verified' ? 'success' : 'warning'}
                size="sm"
              >
                {profile.aadhaarStatus}
              </Badge>
            </div>
          </div>
        </Card>
      )}

      {/* ── Edit Note ── */}
      <div className="farmer-profile__note">
        <Info size={18} />
        <span>{t.profile.editNote}</span>
      </div>
    </div>
  );
}
