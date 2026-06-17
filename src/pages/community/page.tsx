import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

interface Post {
  id: number;
  title: string;
  content: string;
  author_name: string;
  category: string;
  views: number;
  likes: number;
  created_at: string;
}

const categories = [
  { id: 'all', label: '전체' },
  { id: 'free', label: '자유게시판' },
  { id: 'review', label: '경기후기' },
  { id: 'fanart', label: '팬아트' },
  { id: 'info', label: '첼시 소식' },
];

const categoryLabels: Record<string, string> = {
  free: '자유',
  review: '후기',
  fanart: '팬아트',
  info: '소식',
};

function useVisible() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

export default function CommunityPage() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [writeOpen, setWriteOpen] = useState(false);
  const [writeTitle, setWriteTitle] = useState('');
  const [writeContent, setWriteContent] = useState('');
  const [writeCategory, setWriteCategory] = useState('free');
  const [submitting, setSubmitting] = useState(false);
  const [writeError, setWriteError] = useState('');
  const header = useVisible();
  const postsPerPage = 10;

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let query = supabase.from('community_posts').select('*').order('created_at', { ascending: false });
      if (activeCategory !== 'all') {
        query = query.eq('category', activeCategory);
      }
      if (searchQuery) {
        query = query.ilike('title', `%${searchQuery}%`);
      }
      const { data, error: fetchError } = await query;
      if (fetchError) throw fetchError;
      setPosts(data || []);
      setPage(1);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '게시글을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const paginatedPosts = posts.slice((page - 1) * postsPerPage, page * postsPerPage);

  const handleWrite = async () => {
    if (!writeTitle.trim() || !writeContent.trim()) {
      setWriteError('제목과 내용을 모두 입력해주세요.');
      return;
    }
    if (writeContent.length > 2000) {
      setWriteError('내용은 2000자 이내로 작성해주세요.');
      return;
    }
    setSubmitting(true);
    setWriteError('');
    try {
      const { error: insertError } = await supabase.from('community_posts').insert({
        title: writeTitle.trim(),
        content: writeContent.trim(),
        author_name: user?.email?.split('@')[0] || '익명',
        author_id: user?.id || null,
        category: writeCategory,
      });
      if (insertError) throw insertError;
      setWriteOpen(false);
      setWriteTitle('');
      setWriteContent('');
      setWriteCategory('free');
      fetchPosts();
    } catch (e: unknown) {
      setWriteError(e instanceof Error ? e.message : '글 작성에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewPost = async (post: Post) => {
    setSelectedPost(post);
    try {
      await supabase.from('community_posts').update({ views: post.views + 1 }).eq('id', post.id);
    } catch {
      // silently fail view increment
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHrs < 1) return '방금 전';
    if (diffHrs < 24) return `${diffHrs}시간 전`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays < 7) return `${diffDays}일 전`;
    return d.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\./g, '.').replace(/\s/g, '');
  };

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Chelsea%20FC%20fans%20community%20gathering%2C%20Korean%20fans%20discussing%20football%20together%2C%20cozy%20modern%20cafe%20interior%2C%20blue%20themed%20decoration%2C%20warm%20lighting%2C%20friendly%20atmosphere%2C%20candid%20photography&width=1800&height=600&seq=chelsea-community-hero&orientation=landscape"
          alt="커뮤니티"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-accent-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3" style={{ fontFamily: 'var(--font-label)' }}>
            Community
          </p>
          <h1 className="text-white text-5xl md:text-6xl" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.03em' }}>
            커뮤니티
          </h1>
          <p className="text-white/60 text-sm mt-3" style={{ fontFamily: 'var(--font-body)' }}>
            첼시 팬들과 자유롭게 소통하는 공간
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background-50">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div
            ref={header.ref}
            className={`transition-all duration-700 ${header.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="w-10 h-0.5 bg-accent-500 mb-4"></div>
            <h2 className="text-3xl md:text-4xl text-foreground-950 mb-6" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
              팬들의 <span className="text-accent-500">이야기</span>
            </h2>

            {/* Category Tabs + Actions Row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex gap-1.5 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      activeCategory === cat.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                    }`}
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') fetchPosts(); }}
                    className="pl-9 pr-3 py-2 rounded-full border border-background-200 bg-white text-sm text-foreground-800 focus:outline-none focus:border-primary-400 transition-colors w-40 md:w-48"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                  <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-foreground-400 text-sm"></i>
                </div>

                {user ? (
                  <button
                    onClick={() => setWriteOpen(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    <i className="ri-pencil-line text-sm"></i>
                    글쓰기
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-background-100 text-foreground-600 text-sm font-medium hover:bg-background-200 transition-colors cursor-pointer whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    <i className="ri-login-circle-line text-sm"></i>
                    로그인 후 글쓰기
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Post List */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <i className="ri-error-warning-line text-4xl text-foreground-300 block mb-3"></i>
              <p className="text-foreground-500 text-sm mb-3" style={{ fontFamily: 'var(--font-body)' }}>{error}</p>
              <button onClick={fetchPosts} className="px-4 py-2 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap" style={{ fontFamily: 'var(--font-label)' }}>
                다시 시도
              </button>
            </div>
          ) : paginatedPosts.length === 0 ? (
            <div className="text-center py-20">
              <i className="ri-chat-smile-2-line text-5xl text-foreground-300 block mb-4"></i>
              <p className="text-foreground-500 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                {searchQuery ? '검색 결과가 없습니다.' : '아직 등록된 게시글이 없습니다.'}
              </p>
              {!searchQuery && user && (
                <button
                  onClick={() => setWriteOpen(true)}
                  className="mt-4 px-5 py-2 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  첫 게시글 작성하기
                </button>
              )}
            </div>
          ) : (
            <div className="bg-white border border-background-200 rounded-lg overflow-hidden">
              {/* Table Header */}
              <div className="hidden sm:grid grid-cols-[1fr_100px_80px_80px_100px] gap-4 px-6 py-3 bg-background-100 border-b border-background-200">
                <span className="text-foreground-400 text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'var(--font-label)' }}>제목</span>
                <span className="text-foreground-400 text-xs font-semibold uppercase tracking-wider text-center" style={{ fontFamily: 'var(--font-label)' }}>작성자</span>
                <span className="text-foreground-400 text-xs font-semibold uppercase tracking-wider text-center" style={{ fontFamily: 'var(--font-label)' }}>조회</span>
                <span className="text-foreground-400 text-xs font-semibold uppercase tracking-wider text-center" style={{ fontFamily: 'var(--font-label)' }}>추천</span>
                <span className="text-foreground-400 text-xs font-semibold uppercase tracking-wider text-center" style={{ fontFamily: 'var(--font-label)' }}>날짜</span>
              </div>

              {paginatedPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => handleViewPost(post)}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_100px_80px_80px_100px] gap-2 sm:gap-4 px-6 py-3.5 border-b border-background-100 hover:bg-background-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0 ${post.category === 'free' ? 'bg-background-200 text-foreground-500' : post.category === 'review' ? 'bg-primary-100 text-primary-600' : post.category === 'fanart' ? 'bg-accent-100 text-accent-600' : 'bg-secondary-100 text-secondary-600'}`} style={{ fontFamily: 'var(--font-label)' }}>
                      {categoryLabels[post.category] || post.category}
                    </span>
                    <span className="text-foreground-800 text-sm font-medium truncate" style={{ fontFamily: 'var(--font-body)' }}>
                      {post.title}
                    </span>
                  </div>
                  <span className="text-foreground-500 text-xs text-center sm:text-center truncate" style={{ fontFamily: 'var(--font-body)' }}>{post.author_name}</span>
                  <span className="text-foreground-400 text-xs text-center" style={{ fontFamily: 'var(--font-label)' }}>{post.views}</span>
                  <span className="text-foreground-400 text-xs text-center" style={{ fontFamily: 'var(--font-label)' }}>{post.likes}</span>
                  <span className="text-foreground-400 text-xs text-center" style={{ fontFamily: 'var(--font-label)' }}>{formatDate(post.created_at)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1 mt-8">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-100 transition-colors disabled:opacity-30 disabled:cursor-default cursor-pointer"
              >
                <i className="ri-arrow-left-s-line"></i>
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-all cursor-pointer ${
                    p === page ? 'bg-primary-500 text-white' : 'text-foreground-600 hover:bg-background-100'
                  }`}
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-100 transition-colors disabled:opacity-30 disabled:cursor-default cursor-pointer"
              >
                <i className="ri-arrow-right-s-line"></i>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Post Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedPost(null)}></div>
          <div className="relative bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-lg">
            <div className="sticky top-0 bg-white border-b border-background-200 px-6 py-4 flex items-center justify-between rounded-t-lg">
              <div className="min-w-0 mr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${selectedPost.category === 'free' ? 'bg-background-200 text-foreground-500' : selectedPost.category === 'review' ? 'bg-primary-100 text-primary-600' : selectedPost.category === 'fanart' ? 'bg-accent-100 text-accent-600' : 'bg-secondary-100 text-secondary-600'}`} style={{ fontFamily: 'var(--font-label)' }}>
                    {categoryLabels[selectedPost.category] || selectedPost.category}
                  </span>
                </div>
                <h3 className="text-foreground-900 font-bold text-lg" style={{ fontFamily: 'var(--font-body)' }}>{selectedPost.title}</h3>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-background-100 transition-colors cursor-pointer shrink-0"
              >
                <i className="ri-close-line text-foreground-500"></i>
              </button>
            </div>
            <div className="px-6 py-2 border-b border-background-100 flex items-center gap-4 text-xs text-foreground-400" style={{ fontFamily: 'var(--font-label)' }}>
              <span>{selectedPost.author_name}</span>
              <span>조회 {selectedPost.views + 1}</span>
              <span>추천 {selectedPost.likes}</span>
              <span>{new Date(selectedPost.created_at).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="px-6 py-6">
              <p className="text-foreground-700 text-sm leading-relaxed whitespace-pre-wrap" style={{ fontFamily: 'var(--font-body)' }}>
                {selectedPost.content}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Write Modal */}
      {writeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => { if (!submitting) { setWriteOpen(false); setWriteError(''); } }}></div>
          <div className="relative bg-white rounded-lg max-w-xl w-full shadow-lg">
            <div className="px-6 py-4 border-b border-background-200 flex items-center justify-between">
              <h3 className="text-foreground-900 font-bold text-base" style={{ fontFamily: 'var(--font-body)' }}>글 작성</h3>
              <button
                onClick={() => { if (!submitting) { setWriteOpen(false); setWriteError(''); } }}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-background-100 transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-foreground-500"></i>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-foreground-500 text-xs mb-1.5 block" style={{ fontFamily: 'var(--font-label)' }}>카테고리</label>
                <select
                  value={writeCategory}
                  onChange={(e) => setWriteCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-background-200 bg-white text-sm text-foreground-800 focus:outline-none focus:border-primary-400 cursor-pointer"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <option value="free">자유게시판</option>
                  <option value="review">경기후기</option>
                  <option value="fanart">팬아트</option>
                  <option value="info">첼시 소식</option>
                </select>
              </div>
              <div>
                <label className="text-foreground-500 text-xs mb-1.5 block" style={{ fontFamily: 'var(--font-label)' }}>제목</label>
                <input
                  type="text"
                  value={writeTitle}
                  onChange={(e) => setWriteTitle(e.target.value)}
                  placeholder="제목을 입력하세요"
                  maxLength={100}
                  className="w-full px-3 py-2 rounded-lg border border-background-200 bg-white text-sm text-foreground-800 focus:outline-none focus:border-primary-400"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>
              <div>
                <label className="text-foreground-500 text-xs mb-1.5 block" style={{ fontFamily: 'var(--font-label)' }}>내용</label>
                <textarea
                  value={writeContent}
                  onChange={(e) => setWriteContent(e.target.value)}
                  placeholder="내용을 입력하세요 (최대 2000자)"
                  maxLength={2000}
                  rows={6}
                  className="w-full px-3 py-2 rounded-lg border border-background-200 bg-white text-sm text-foreground-800 focus:outline-none focus:border-primary-400 resize-none"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
                <span className="text-foreground-400 text-xs mt-1 block" style={{ fontFamily: 'var(--font-label)' }}>
                  {writeContent.length}/2000
                </span>
              </div>
              {writeError && (
                <p className="text-red-500 text-xs" style={{ fontFamily: 'var(--font-body)' }}>{writeError}</p>
              )}
              <button
                onClick={handleWrite}
                disabled={submitting}
                className="w-full py-2.5 rounded-lg bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                {submitting ? '등록 중...' : '등록하기'}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}