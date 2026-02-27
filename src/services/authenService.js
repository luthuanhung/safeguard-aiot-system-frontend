// authenService.js - PHIÊN BẢN GIẢ LẬP (MOCK)

const API_URL = '/api/users'; // Giữ lại biến này cho vui thôi

// Hàm giả lập parse JSON (Không dùng nhưng giữ lại để sau này revert cho dễ)
const safeJsonParse = async (response) => {
    return {}; 
};

export async function registerUser(userData) {
    console.log("⚠️ [MOCK MODE] Registering user:", userData);
    
    await new Promise(resolve => setTimeout(resolve, 800)); // Delay tí cho nguy hiểm

    // Trả về dữ liệu thành công giả
    return {
        success: true,
        message: "Mock registration successful",
        user: {
            ...userData,
            _id: "new_user_" + Date.now(),
            role: userData.role || "Buyer"
        }
    };
}

export async function loginUser(credentials) {
    console.log("⚠️ [MOCK MODE] Logging in with:", credentials);

    await new Promise(resolve => setTimeout(resolve, 800));

    // Trả về dữ liệu thành công giả
    return {
        success: true,
        token: "fake_jwt_token_123456",
        user: {
            _id: "user_login_001",
            username: "Demo_User",
            email: credentials.email,
            role: "Buyer" // Mặc định là Buyer, Hưng có thể sửa logic if/else ở đây nếu muốn test
        }
    };
}