import api from './axios';

/**
 * AUTHENTICATION APIs
 */
export const authApi = {
  login: async (formData: URLSearchParams) => {
    const { data } = await api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data; // { access_token, token_type }
  },
  
  register: async (payload: Record<string, string>) => {
    const { data } = await api.post('/auth/register', payload);
    return data; // User object
  },
  
  getMe: async () => {
    const { data } = await api.get('/auth/me');
    return data; // User object with streak
  },
};

/**
 * GOAL APIs
 */
export const goalApi = {
  create: async (payload: { title: string; duration: number }) => {
    const { data } = await api.post('/goals/', payload);
    return data;
  },
  
  getAll: async () => {
    const { data } = await api.get('/goals/');
    return data;
  },
};

/**
 * TASK APIs
 */
export const taskApi = {
  getToday: async () => {
    const { data } = await api.get('/tasks/today');
    return data;
  },
  
  updateStatus: async (taskId: number, newStatus: string) => {
    const { data } = await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
    return data;
  },
  
  bulkSave: async (payload: { goal_id: number; plan_data: Record<string, string[]> }) => {
    const { data } = await api.post('/tasks/bulk-save', payload);
    return data;
  },
};

/**
 * AI APIs
 */
export const aiApi = {
  generatePlan: async (payload: { goal: string; duration: number }) => {
    const { data } = await api.post('/ai/generate-plan', payload);
    return data; // JSON plan dict
  },
  generateAndSavePlan: async (payload: { goal: string; duration: number }) => {
    const { data } = await api.post('/ai/generate-and-save-plan', payload);
    return data; // { status: "processing", goal_id, job_id }
  },
  checkJobStatus: async (jobId: string) => {
    const { data } = await api.get(`/ai/task-status/${jobId}`);
    return data;
  },
};

/**
 * ANALYTICS APIs
 */
export const analyticsApi = {
  getStreak: async () => {
    const { data } = await api.get('/analytics/streak');
    return data; // { current_streak, longest_streak }
  },
  getAnalytics: async () => {
    const { data } = await api.get('/analytics/');
    return data; // { completion_rate, total_tasks, completed_tasks, weekly_progress }
  },
};


