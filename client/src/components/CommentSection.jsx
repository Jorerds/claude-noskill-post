import { useState, useEffect } from 'react';
import { MessageSquare, Heart, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import useCommentStore from '../store/commentStore';
import useAuthStore from '../store/authStore';

export default function CommentSection({ postId }) {
  const { user } = useAuthStore();
  const { comments, fetchComments, createComment, likeComment } =
    useCommentStore();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments(postId);
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() || !user) return;

    setLoading(true);
    try {
      await createComment({
        postId,
        authorId: user.id,
        content: content.trim(),
        likes: 0,
        createdAt: new Date().toISOString(),
      });
      setContent('');
    } catch (error) {
      console.error('Failed to create comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (commentId, currentLikes) => {
    if (!user) return;
    await likeComment(commentId, currentLikes);
  };

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
        <MessageSquare className="w-5 h-5 mr-2" />
        评论 ({comments.length})
      </h2>

      {/* Comment List */}
      <div className="space-y-4 mb-8">
        {comments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            暂无评论，快来抢沙发吧
          </div>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="border-b pb-4 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-800 mb-2">{comment.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true, locale: zhCN })}</span>
                    <button
                      onClick={() => handleLike(comment.id, comment.likes)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span>{comment.likes || 0}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Comment Form */}
      {user ? (
        <form onSubmit={handleSubmit}>
          <div className="flex items-start space-x-4">
            <img
              src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
              alt={user.username}
              className="w-10 h-10 rounded-full bg-gray-100 flex-shrink-0"
            />
            <div className="flex-1">
              <textarea
                rows={3}
                className="input-field resize-none mb-3"
                placeholder="写下你的评论..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !content.trim()}
                  className="btn-primary text-sm"
                >
                  {loading ? '发送中...' : '发表评论'}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 rounded-lg p-4 text-center text-gray-600">
          请登录后发表评论
        </div>
      )}
    </div>
  );
}
