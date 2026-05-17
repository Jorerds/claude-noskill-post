import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Clock,
  User,
  MessageSquare,
  Heart,
  Star,
  Tag,
  Eye,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import usePostStore from '../store/postStore';
import useCommentStore from '../store/commentStore';
import useAuthStore from '../store/authStore';
import CommentSection from '../components/CommentSection';

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { currentPost, fetchPostById, incrementViews, categories } =
    usePostStore();
  const { comments, fetchComments } = useCommentStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        await incrementViews(id);
        await fetchPostById(id);
        await fetchComments(id);
      } catch (error) {
        console.error('Failed to load post:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading || !currentPost) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === currentPost.categoryId);

  return (
    <div className="space-y-6">
      {/* Post Content */}
      <article className="card">
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-4">
            {category && (
              <span
                className="px-3 py-1 text-sm font-medium rounded"
                style={{
                  backgroundColor: category.color + '20',
                  color: category.color,
                }}
              >
                {category.name}
              </span>
            )}
            {currentPost.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded flex items-center"
              >
                <Tag className="w-3 h-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {currentPost.title}
          </h1>

          <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
            <span className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              作者
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {formatDistanceToNow(new Date(currentPost.createdAt), {
                addSuffix: true,
                locale: zhCN,
              })}
            </span>
            <span className="flex items-center">
              <Eye className="w-4 h-4 mr-1" />
              {currentPost.views || 0} 浏览
            </span>
            <span className="flex items-center">
              <Heart className="w-4 h-4 mr-1" />
              {currentPost.likes || 0} 点赞
            </span>
          </div>
        </div>

        <div className="prose max-w-none border-t pt-6">
          <p className="text-gray-800 whitespace-pre-wrap">
            {currentPost.content}
          </p>
        </div>
      </article>

      {/* Comments */}
      <CommentSection postId={id} />
    </div>
  );
}
