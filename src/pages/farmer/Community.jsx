import { useState, useMemo } from 'react';
import {
  Users, MessageSquare, Search, ThumbsUp, Send, Plus, X,
  HelpCircle, Award, Flag, CheckCircle2, Camera, AlertTriangle,
  Heart, ChevronDown, Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import {
  COMMUNITY_CATEGORIES, POST_TYPES, CONTRIBUTOR_BADGES,
  communityPosts, helpRequests, topContributors
} from '../../data/communityMockData';

// ── Tabs ────────────────────────────────────────────────────
const TABS = [
  { id: 'feed', label: 'Feed', icon: MessageSquare },
  { id: 'help', label: 'Need Help?', icon: HelpCircle },
  { id: 'contributors', label: 'Contributors', icon: Award },
];

function getBadgeInfo(badge) {
  if (!badge) return null;
  return CONTRIBUTOR_BADGES[badge] || null;
}

export default function Community() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [expandedPost, setExpandedPost] = useState(null);

  // Create post form state
  const [newPostType, setNewPostType] = useState('question');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('general');

  // ── Filtered posts ──────────────────────────────────────
  const filteredPosts = useMemo(() => {
    let posts = communityPosts;
    if (selectedCategory !== 'all') {
      posts = posts.filter(p => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.author.name.toLowerCase().includes(q)
      );
    }
    return posts;
  }, [selectedCategory, searchQuery]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    setShowCreatePost(false);
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostType('question');
    setNewPostCategory('general');
  };

  return (
    <div className="community-page">
      {/* ── Disclaimer Banner ──────────────────────────── */}
      <div className="community-disclaimer">
        <AlertTriangle size={16} />
        <span>Community posts reflect farmer experiences and are not verified by DHAAN. For AI-assisted guidance, use the Crop Health section.</span>
      </div>

      {/* ── Header ─────────────────────────────────────── */}
      <div className="community-header">
        <div className="community-header__left">
          <Users size={24} />
          <div>
            <h1 className="community-title">Farmer Community</h1>
            <p className="community-subtitle">{communityPosts.length} posts · {topContributors.length} active farmers</p>
          </div>
        </div>
        <Button variant="primary" size="md" icon={Plus} onClick={() => setShowCreatePost(true)}>
          Create Post
        </Button>
      </div>

      {/* ── Tabs ───────────────────────────────────────── */}
      <div className="community-tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`community-tab ${activeTab === tab.id ? 'community-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={18} />
            <span>{tab.label}</span>
            {tab.id === 'help' && (
              <span className="community-tab__badge">{helpRequests.filter(r => r.status === 'open').length}</span>
            )}
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════
         FEED TAB
         ═══════════════════════════════════════════════════ */}
      {activeTab === 'feed' && (
        <>
          {/* Search */}
          <div className="community-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search posts, topics, or farmers…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Chips */}
          <div className="community-categories">
            {COMMUNITY_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`community-chip ${selectedCategory === cat.id ? 'community-chip--active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="community-feed">
            {filteredPosts.length === 0 ? (
              <Card padding="lg" className="community-empty">
                <MessageSquare size={48} strokeWidth={1.2} />
                <p>No posts found. Try a different search or category.</p>
              </Card>
            ) : (
              filteredPosts.map(post => {
                const badgeInfo = getBadgeInfo(post.author.badge);
                const catInfo = COMMUNITY_CATEGORIES.find(c => c.id === post.category);
                const isExpanded = expandedPost === post.id;
                return (
                  <Card key={post.id} padding="md" hover className="community-post">
                    {/* Post Header */}
                    <div className="community-post__header">
                      <div className="community-post__avatar">
                        {post.author.name.charAt(0)}
                      </div>
                      <div className="community-post__author-info">
                        <div className="community-post__author-row">
                          <span className="community-post__author-name">{post.author.name}</span>
                          {badgeInfo && (
                            <span className="community-post__badge" title={badgeInfo.label}>
                              {badgeInfo.emoji}
                            </span>
                          )}
                        </div>
                        <span className="community-post__time">{post.time}</span>
                      </div>
                      <div className="community-post__meta">
                        {catInfo && (
                          <span className="community-post__category-pill">
                            {catInfo.icon} {catInfo.label}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Post Type Badge */}
                    <div className="community-post__type-row">
                      {POST_TYPES.find(t => t.id === post.type) && (
                        <span className={`community-post__type community-post__type--${post.type}`}>
                          {POST_TYPES.find(t => t.id === post.type).icon} {POST_TYPES.find(t => t.id === post.type).label}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <h3 className="community-post__title">{post.title}</h3>
                    <p className="community-post__content">{post.content}</p>

                    {/* Image */}
                    {post.image && (
                      <div className="community-post__image">
                        <img src={post.image} alt={post.title} />
                      </div>
                    )}

                    {/* Actions */}
                    <div className="community-post__actions">
                      <button className="community-action-btn">
                        <ThumbsUp size={16} />
                        <span>{post.likes}</span>
                      </button>
                      <button
                        className="community-action-btn"
                        onClick={() => setExpandedPost(isExpanded ? null : post.id)}
                      >
                        <MessageSquare size={16} />
                        <span>{post.comments.length}</span>
                      </button>
                      <button className="community-action-btn community-action-btn--report" title="Report post">
                        <Flag size={14} />
                      </button>
                    </div>

                    {/* Comments (expanded) */}
                    {isExpanded && post.comments.length > 0 && (
                      <div className="community-comments">
                        {post.comments.map(c => (
                          <div key={c.id} className="community-comment">
                            <div className="community-comment__header">
                              <strong>{c.author}</strong>
                              <span className="community-comment__time">{c.time}</span>
                              {c.isHelpful && (
                                <span className="community-comment__helpful">
                                  <CheckCircle2 size={12} /> Helpful
                                </span>
                              )}
                            </div>
                            <p>{c.content}</p>
                            <div className="community-comment__actions">
                              <button className="community-action-btn community-action-btn--sm">
                                <ThumbsUp size={13} /> <span>{c.likes}</span>
                              </button>
                              <button className="community-action-btn community-action-btn--sm">
                                <CheckCircle2 size={13} /> <span>Mark Helpful</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                );
              })
            )}
          </div>
        </>
      )}

      {/* ═══════════════════════════════════════════════════
         HELP TAB
         ═══════════════════════════════════════════════════ */}
      {activeTab === 'help' && (
        <div className="community-help">
          <div className="community-help__intro">
            <HelpCircle size={32} />
            <div>
              <h2>Need Help?</h2>
              <p>Request practical help from nearby farmers and community volunteers.</p>
            </div>
          </div>

          <Button variant="primary" size="md" icon={Plus} onClick={() => setShowCreatePost(true)} fullWidth>
            Create Help Request
          </Button>

          <div className="community-help__list">
            {helpRequests.map(req => (
              <Card key={req.id} padding="md" className={`community-help-card ${req.status === 'resolved' ? 'community-help-card--resolved' : ''}`}>
                <div className="community-help-card__header">
                  <div className="community-help-card__avatar">{req.author.name.charAt(0)}</div>
                  <div>
                    <span className="community-help-card__name">{req.author.name}</span>
                    <span className="community-help-card__time">{req.time}</span>
                  </div>
                  <Badge variant={req.status === 'resolved' ? 'success' : 'terracotta'} size="sm">
                    {req.status === 'resolved' ? '✓ Resolved' : '● Open'}
                  </Badge>
                </div>
                <h3 className="community-help-card__title">{req.title}</h3>
                <p className="community-help-card__desc">{req.description}</p>

                {req.helpers.length > 0 && (
                  <div className="community-help-card__helpers">
                    <span className="community-help-card__helpers-label">
                      🤝 {req.helpers.length} helper{req.helpers.length > 1 ? 's' : ''} responded
                    </span>
                    {req.helpers.map((h, i) => (
                      <div key={i} className="community-helper-response">
                        <strong>{h.name}</strong>: {h.note}
                        <span className="community-helper-time">{h.time}</span>
                      </div>
                    ))}
                  </div>
                )}

                {req.status === 'open' && (
                  <Button variant="secondary" size="sm" icon={Heart} fullWidth>
                    Offer to Help
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
         CONTRIBUTORS TAB
         ═══════════════════════════════════════════════════ */}
      {activeTab === 'contributors' && (
        <div className="community-contributors">
          <div className="community-contributors__intro">
            <Award size={28} />
            <h2>Top Contributors</h2>
          </div>

          <div className="community-badge-legend">
            {Object.entries(CONTRIBUTOR_BADGES).map(([key, b]) => (
              <div key={key} className="community-badge-item">
                <span className="community-badge-emoji">{b.emoji}</span>
                <span className="community-badge-label">{b.label}</span>
                <span className="community-badge-threshold">{b.threshold}+ helpful answers</span>
              </div>
            ))}
          </div>

          <div className="community-leaderboard">
            {topContributors.map((person, i) => {
              const badgeInfo = getBadgeInfo(person.badge);
              return (
                <Card key={person.farmerId} padding="md" className="community-leader-card">
                  <div className="community-leader__rank">#{i + 1}</div>
                  <div className="community-leader__avatar">{person.name.charAt(0)}</div>
                  <div className="community-leader__info">
                    <div className="community-leader__name-row">
                      <span className="community-leader__name">{person.name}</span>
                      {badgeInfo && (
                        <span className="community-leader__badge" title={badgeInfo.label}>
                          {badgeInfo.emoji} {badgeInfo.label}
                        </span>
                      )}
                    </div>
                    <span className="community-leader__crop">{person.crop} farmer</span>
                  </div>
                  <div className="community-leader__stats">
                    <div className="community-leader__stat">
                      <span className="community-leader__stat-num">{person.helpfulAnswers}</span>
                      <span className="community-leader__stat-label">Helpful</span>
                    </div>
                    <div className="community-leader__stat">
                      <span className="community-leader__stat-num">{person.postsCount}</span>
                      <span className="community-leader__stat-label">Posts</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
         CREATE POST MODAL
         ═══════════════════════════════════════════════════ */}
      {showCreatePost && (
        <div className="community-modal-overlay" onClick={() => setShowCreatePost(false)}>
          <div className="community-modal" onClick={e => e.stopPropagation()}>
            <div className="community-modal__header">
              <h2><Plus size={20} /> Create Post</h2>
              <button className="community-modal__close" onClick={() => setShowCreatePost(false)}>
                <X size={24} />
              </button>
            </div>
            <form className="community-modal__body" onSubmit={handleCreatePost}>
              {/* Post Type */}
              <label className="community-modal__label">Post Type</label>
              <div className="community-type-picker">
                {POST_TYPES.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    className={`community-type-btn ${newPostType === t.id ? 'community-type-btn--active' : ''}`}
                    onClick={() => setNewPostType(t.id)}
                  >
                    <span>{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>

              {/* Category */}
              <label className="community-modal__label">Category</label>
              <select
                className="community-modal__select"
                value={newPostCategory}
                onChange={e => setNewPostCategory(e.target.value)}
              >
                {COMMUNITY_CATEGORIES.filter(c => c.id !== 'all').map(c => (
                  <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                ))}
              </select>

              {/* Title */}
              <label className="community-modal__label">Title</label>
              <input
                type="text"
                className="community-modal__input"
                value={newPostTitle}
                onChange={e => setNewPostTitle(e.target.value)}
                placeholder="Write a clear title…"
                required
              />

              {/* Content */}
              <label className="community-modal__label">Details</label>
              <textarea
                className="community-modal__textarea"
                value={newPostContent}
                onChange={e => setNewPostContent(e.target.value)}
                placeholder="Describe your question, idea, or situation…"
                rows={4}
                required
              />

              <Button variant="primary" size="lg" fullWidth icon={Send} type="submit">
                Post to Community
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
