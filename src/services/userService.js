// userService.js - PHIÊN BẢN GIẢ LẬP (MOCK)

export default async function getCurrentUser() {
    console.log("⚠️ [MOCK MODE] Getting current user...");
    
    // Giả vờ đợi 0.5s cho giống thật
    await new Promise(resolve => setTimeout(resolve, 500));

    // Trả về luôn một User giả (Hardcode)
    // Hưng muốn test vai trò nào thì sửa chữ 'role' ở dưới (Buyer, Seller, Admin, Shipper)
    return {
        _id: "user_demo_001",
        username: "Demo_Buyer",
        email: "demo@bku.edu.vn",
        role: "Buyer", // <--- Sửa cái này để test giao diện Seller/Admin
        avatar: {
            url: "https://i.pravatar.cc/150?u=demo"
        },
        dateOfBirth: "2000-01-01",
        phoneNumber: "0909123456",
        address: "BKU Campus, Ly Thuong Kiet"
    };
}