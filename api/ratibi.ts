import { api } from "./api";

export const ratibiApi = {
  // Auth
  sendOtp: async (phone: string) => {
    const response = await api.post("/auth/otp/send", { phone });
    return response.data;
  },

  verifyOtp: async (data: { phone: string; code: string; name?: string }) => {
    const response = await api.post("/auth/otp/verify", data);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get("/me");
    return response.data;
  },

  updateMe: async (data: { name: string; email?: string }) => {
    const response = await api.put("/me", data);
    return response.data;
  },

  logout: async () => {
    const response = await api.post("/auth/logout");
    return response.data;
  },

  // Companies
  addCompany: async (data: { name: string; logo?: string }) => {
    const response = await api.post("/companies", data);
    return response.data;
  },

  // Dashboard
  getStats: async () => {
    const response = await api.get("/dashboard/stats");
    return response.data;
  },

  // Employees
  getEmployees: async () => {
    const response = await api.get("/employees");
    return response.data;
  },

  getEmployee: async (id: number) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  addEmployee: async (data: any) => {
    const response = await api.post("/employees", data);
    return response.data;
  },

  updateEmployee: async (id: number, data: any) => {
    const response = await api.put(`/employees/${id}`, data);
    return response.data;
  },

  deleteEmployee: async (id: number) => {
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  },

  payEmployee: async (id: number) => {
    const response = await api.post(`/employees/${id}/pay`);
    return response.data;
  },

  stopSalary: async (id: number) => {
    const response = await api.put(`/employees/${id}`, { status: 'paused' });
    return response.data;
  },

  resumeSalary: async (id: number) => {
    const response = await api.put(`/employees/${id}`, { status: 'active' });
    return response.data;
  },

  // Cards
  getCards: async () => {
    const response = await api.get("/cards");
    return response.data;
  },

  addCard: async (data: any) => {
    const response = await api.post("/cards", data);
    return response.data;
  },

  // Notifications
  getNotifications: async () => {
    const response = await api.get("/notifications");
    return response.data;
  },

  markNotificationRead: async (id: number) => {
    const response = await api.post(`/notifications/${id}/read`);
    return response.data;
  },

  markAllNotificationsRead: async () => {
    const response = await api.post("/notifications/read-all");
    return response.data;
  },

  // Reports
  getReports: async (period: string = 'month') => {
    const response = await api.get(`/dashboard/stats?period=${period}`);
    return response.data;
  },

  // Transactions
  getTransactions: async () => {
    const response = await api.get("/transactions");
    return response.data;
  },
};
