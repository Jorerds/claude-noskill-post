import { create } from 'zustand';
import api from '../utils/api';

const useCommentStore = create((set) => ({
  comments: [],

  fetchComments: async (postId) => {
    const res = await api.get(`/comments?postId=${postId}&_sort=createdAt&_order=asc`);
    set({ comments: res.data });
    return res.data;
  },

  createComment: async (commentData) => {
    const res = await api.post('/comments', commentData);
    set((state) => ({ comments: [...state.comments, res.data] }));
    return res.data;
  },

  deleteComment: async (id) => {
    await api.delete(`/comments/${id}`);
    set((state) => ({
      comments: state.comments.filter((c) => c.id !== id),
    }));
  },

  likeComment: async (id, currentLikes) => {
    const res = await api.patch(`/comments/${id}`, {
      likes: (currentLikes || 0) + 1,
    });
    set((state) => ({
      comments: state.comments.map((c) => (c.id === id ? res.data : c)),
    }));
    return res.data;
  },
}));

export default useCommentStore;
