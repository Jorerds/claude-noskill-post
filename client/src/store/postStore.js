import { create } from 'zustand';
import api from '../utils/api';

const usePostStore = create((set) => ({
  posts: [],
  categories: [],
  currentPost: null,

  fetchCategories: async () => {
    const res = await api.get('/categories');
    set({ categories: res.data });
    return res.data;
  },

  fetchPosts: async (categoryId = null) => {
    let url = '/posts?_sort=createdAt&_order=desc';
    if (categoryId) {
      url += `&categoryId=${categoryId}`;
    }
    const res = await api.get(url);
    set({ posts: res.data });
    return res.data;
  },

  fetchPostById: async (id) => {
    const res = await api.get(`/posts/${id}`);
    set({ currentPost: res.data });
    return res.data;
  },

  createPost: async (postData) => {
    const res = await api.post('/posts', postData);
    set((state) => ({ posts: [res.data, ...state.posts] }));
    return res.data;
  },

  updatePost: async (id, postData) => {
    const res = await api.patch(`/posts/${id}`, postData);
    set((state) => ({
      posts: state.posts.map((p) => (p.id === id ? res.data : p)),
      currentPost: state.currentPost?.id === id ? res.data : state.currentPost,
    }));
    return res.data;
  },

  deletePost: async (id) => {
    await api.delete(`/posts/${id}`);
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== id),
    }));
  },

  incrementViews: async (id) => {
    const post = await api.get(`/posts/${id}`);
    const updated = await api.patch(`/posts/${id}`, {
      views: (post.data.views || 0) + 1,
    });
    set((state) => ({
      currentPost: updated.data,
      posts: state.posts.map((p) => (p.id === id ? updated.data : p)),
    }));
  },
}));

export default usePostStore;
