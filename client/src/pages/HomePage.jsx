import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Clock, User, ChevronRight } from 'lucide-react';
import useAuthStore from '../store/authStore';
import usePostStore from '../store/postStore';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { categories, posts, fetchCategories, fetchPosts } = usePostStore();
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchPosts();
  }, []);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId === selectedCategory ? null : categoryId);
    fetchPosts(categoryId);
  };

  const handlePostClick = (id) => {
    navigate(`/post/${id}`);
  };

  return (
    <div>
      {/* Categories */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">版块分类</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`card p-4 text-left transition-all hover:shadow-lg ${
                selectedCategory === category.id
                  ? 'ring-2 ring-blue-500 bg-blue-50'
                  : ''
              }`}
              style={{ borderLeft: `4px solid ${category.color}` }}
            >
              <h3 className="font-semibold text-gray-900">{category.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{category.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {selectedCategory
              ? categories.find((c) => c.id === selectedCategory)?.name
              : '全部帖子'}
          </h2>
          {selectedCategory && (
            <button
              onClick={() => {
                setSelectedCategory(null);
                fetchPosts();
              }}
              className="text-blue-500 hover:text-blue-600 text-sm"
            >
              显示全部
            </button>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>暂无帖子</p>
          </div>
        ) : (
          posts.map((post) => (
            <article
              key={post.id}
              onClick={() => handlePostClick(post.id)}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span
                      className="px-2 py-1 text-xs font-medium rounded"
                      style={{
                        backgroundColor:
                          categories.find((c) => c.id === post.categoryId)
                            ?.color + '20',
                        color:
                          categories.find((c) => c.id === post.categoryId)
                            ?.color,
                      }}
                    >
                      {categories.find((c) => c.id === post.categoryId)?.name}
                    </span>
                    {post.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-2 mb-3">
                    {post.content}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      作者
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {formatDistanceToNow(new Date(post.createdAt), {
                        addSuffix: true,
                        locale: zhCN,
                      })}
                    </span>
                    <span>{post.views || 0} 浏览</span>
                    <span>{post.likes || 0} 点赞</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
