import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Card, FormField, ImageViewer, LogoTile, ModelFilter, StatCard } from '../components';
import { IMAGE_MODELS } from '../constants';

const Loader = React.lazy(() => import('../components/Loader'));

const PRIORITY_COUNT = 1;
const SITE_LOGO = '/brand-logos/SC.svg';

const FALLBACK_PREVIEW_TRIGGER = 'image not found';
const FALLBACK_PREVIEW_POST = {
  _id: 'fallback-preview',
  name: 'Art/official',
  prompt: "Fallback image shown when an asset fails to load",
  photo: '',
  modelId: 'gpt-image-1.5',
};

const filterPosts = (posts, query) => {
  const trimmedQuery = query.trim();
  if (trimmedQuery === '') return null;
  if (trimmedQuery === FALLBACK_PREVIEW_TRIGGER) return [FALLBACK_PREVIEW_POST];

  return (posts || []).filter((item) => {
    const modelEntry = IMAGE_MODELS.find((m) => m.id === item.modelId);
    const modelLabel = modelEntry?.label?.toLowerCase() || '';
    return (
      (item.name || '').toLowerCase().includes(trimmedQuery) ||
      (item.prompt || '').toLowerCase().includes(trimmedQuery) ||
      (item.modelId || '').toLowerCase().includes(trimmedQuery) ||
      modelLabel.includes(trimmedQuery)
    );
  });
};

// The tile matches the selected filter chip: that model's logo, or the site's own for "All".
const EmptyFeed = ({ modelId, title }) => {
  const model = IMAGE_MODELS.find((m) => m.id === modelId);
  return (
    <div className="pt-2 flex flex-col items-center gap-4">
      {/* Same box as the image preview on the Create page, so the two match at every screen size. */}
      <div className="relative aspect-square w-full lg:w-[calc(50%-1rem)] max-w-[509px] short:max-w-sm rounded-xl border border-[#10131f]/30 overflow-hidden">
        <LogoTile
          iconLogo={model?.iconLogo || SITE_LOGO}
          scale={model?.placeholderScale}
          className="absolute inset-0"
          aria-hidden="true"
        />
      </div>
      <h2 className="font-medium text-[#10131f] text-xl">{title}</h2>
    </div>
  );
};

const Home = ({ stats, selectedModel, onRefreshStats }) => {
  const currentModel = IMAGE_MODELS.find((m) => m.id === selectedModel) || IMAGE_MODELS[0];
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [allPosts, setAllPosts] = useState(null);

  const [showLoader, setShowLoader] = useState(false);

  const [searchText, setSearchText] = useState('');
  const [searchedResults, setSearchedResults] = useState(null);
  const [searchTimeout, setSearchTimeout] = useState(null);
  const [modelFilter, setModelFilter] = useState(null);
  const [openId, setOpenId] = useState(null);
  const closeViewer = useCallback(() => setOpenId(null), []);
  const searchTextRef = useRef(searchText);
  searchTextRef.current = searchText;

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => setShowLoader(true), 3000);
      return () => clearTimeout(timer);
    }
    setShowLoader(false);
  }, [loading]);

  const loadPosts = useCallback(async ({ isRefresh = false } = {}) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      let result;

      if (!isRefresh) {
        const prefetched = window.__PREFETCH_POSTS__;
        if (prefetched) {
          window.__PREFETCH_POSTS__ = null;
          result = await prefetched;
        }
      }

      if (!result) {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/v1/post`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        result = await response.json();
      }

      await new Promise((resolve) => setTimeout(resolve, 0));
      const posts = result.data;
      setAllPosts(posts);

      if (isRefresh) {
        setSearchedResults(filterPosts(posts, searchTextRef.current));
      }
    } catch (err) {
      console.error('Error fetching posts:', err.message);
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadPosts();

    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadPosts]);

  const handleRefresh = () => {
    if (loading || refreshing) return;
    loadPosts({ isRefresh: true });
    onRefreshStats?.();
  };

  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    const trimmedQuery = query.trim();
    setSearchText(query);
    if (!trimmedQuery) setSearchedResults(null);

    clearTimeout(searchTimeout);

    setSearchTimeout(
      setTimeout(() => {
        setSearchedResults(filterPosts(allPosts, trimmedQuery));
      }, 500)
    );
  };

  // Results arrive a moment after typing; until then, keep showing the feed.
  const isSearching = Boolean(searchText && searchedResults);
  const matches = isSearching ? searchedResults : allPosts;
  const renderData = modelFilter ? matches?.filter((post) => post.modelId === modelFilter) : matches;

  return (
    <>
      <section className="max-w-7xl mx-auto" inert={Boolean(openId)}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-6">
          <div>
            <h1 className="font-extrabold text-[#10131f] text-[32px]">Art/official</h1>
            <p className="mt-2 text-[#10131f] text-[16px]">
              Explore a collection of imaginative AI-generated images!
            </p>
          </div>

          {stats && (
            <div className="flex justify-center md:justify-end">
              <StatCard
                imageCount={stats.imageCount}
                userCount={stats.userCount}
                iconLogo={currentModel.iconLogo}
                iconClassName={currentModel.statIconClass}
                iconScale={currentModel.iconScale}
                iconScaleDesktop={currentModel.iconScaleDesktop}
                onRefresh={handleRefresh}
                refreshing={refreshing}
              />
            </div>
          )}
        </div>

        <div className="mt-10 max-w-[700px] mx-auto">
          <FormField
            type="text"
            name="text"
            labelName="Search posts"
            srOnly
            placeholder="🔍 Search posts by name, prompt, or model"
            value={searchText}
            handleChange={handleSearchChange}
          />
        </div>

        {allPosts && (
          <div className="mt-4">
            <ModelFilter posts={allPosts} value={modelFilter} onChange={setModelFilter} />
          </div>
        )}

        <div className="mt-10">
          {loading ? (
            showLoader && (
              <Suspense fallback={null}>
                <div className="flex justify-center items-center">
                  <Loader />
                </div>
              </Suspense>
            )
          ) : renderData?.length > 0 ? (
            <>
              {isSearching && (
                <h2 className="font-medium text-[#10131f] text-xl mb-3">
                  Showing results for "{searchText}":
                </h2>
              )}
              <div className="grid lg:grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 grid-cols-1 gap-3">
                {renderData.map((post, index) => (
                  <Card key={post._id} {...post} priority={index < PRIORITY_COUNT} onOpen={setOpenId} />
                ))}
              </div>
            </>
          ) : (
            <EmptyFeed modelId={modelFilter} title={isSearching ? 'No results found' : 'No images yet'} />
          )}
        </div>
      </section>
      {openId && (
        <ImageViewer posts={renderData.filter((post) => post.photo)} startId={openId} onClose={closeViewer} />
      )}
    </>
  );
};

export default Home;