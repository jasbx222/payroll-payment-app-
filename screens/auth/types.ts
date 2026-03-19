// البيانات اللي نرسلها للـ API
export interface LoginUser {
  email: string;
  password: string;
}

// الريسبونس اللي يرجع من السيرفر
export interface LoginResponse {
  token: string;
  data: {
    id: number;
    name: string;
    email: string;
  
  };
}


export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  email: string;
  password: string;
  fcm_token: string;
}
