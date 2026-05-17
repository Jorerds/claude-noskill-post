import { useEffect } from 'react';
import { User, Mail, Calendar } from 'lucide-react';
import useAuthStore from '../store/authStore';

export default function ProfilePage() {
  const { user } = useAuthStore();

  if (!user) {
    return <div>未登录</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">个人中心</h1>

      <div className="card">
        <div className="flex items-center space-x-4 mb-6">
          <img
            src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
            alt={user.username}
            className="w-20 h-20 rounded-full bg-gray-100"
          />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {user.username}
            </h2>
            <span className="text-sm text-gray-500">{user.email}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-gray-600">
            <User className="w-5 h-5" />
            <span>用户名：{user.username}</span>
          </div>
          <div className="flex items-center space-x-3 text-gray-600">
            <Mail className="w-5 h-5" />
            <span>邮箱：{user.email}</span>
          </div>
          <div className="flex items-center space-x-3 text-gray-600">
            <Calendar className="w-5 h-5" />
            <span>
              注册时间：{new Date(user.createdAt).toLocaleDateString('zh-CN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
