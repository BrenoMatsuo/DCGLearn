import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import UserTableRow from '../components/UserTableRow';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [adminName, setAdminName] = useState('Admin');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, teachers: 0, students: 0, courses: 12 });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    // 1. Kiểm tra xác thực quyền Admin bảo mật
    if (!token || !userStr) {
      window.location.href = 'index.html';
      return;
    }

    const user = JSON.parse(userStr);
    const userRole = (user.role || '').toLowerCase().trim();
    if (userRole !== 'admin') {
      alert('Tài khoản không có quyền truy cập quản trị viên!');
      window.location.href = 'index.html';
      return;
    }

    setAdminName(user.name || 'Admin');
    loadUsers(token);
  }, []);

  // 2. Fetch danh sách người dùng từ Server
  const loadUsers = async (token) => {
    try {
      setLoading(true);
      const response = await fetch('/api/user/all', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();

      if (response.ok) {
        const userList = data.users || [];
        setUsers(userList);

        // Phân tách tính toán số liệu tự động bằng JS
        const teachers = userList.filter(u => (u.role || '').toLowerCase().trim() === 'teacher').length;
        const students = userList.filter(u => (u.role || '').toLowerCase().trim() === 'student').length;
        
        setStats({
          total: userList.length,
          teachers: teachers,
          students: students,
          courses: 12 // Dữ liệu mẫu tĩnh của hệ thống khóa học
        });
      } else {
        alert('Không thể tải danh sách: ' + data.message);
      }
    } catch (error) {
      console.error('Lỗi kết nối API:', error);
    } finally {
      setLoading(false);
    }
  };

  // 3. Hàm Đăng xuất hệ thống thống nhất
  const handleLogout = () => {
    if (confirm("Bạn có chắc chắn muốn đăng xuất khỏi hệ thống quản trị viên không?")) {
      localStorage.clear();
      window.location.href = 'index.html';
    }
  };

  // 4. Các hàm xử lý hành động (Sửa / Xóa)
  const handleEditUser = (id) => {
    window.location.href = `updatepw.html?id=${id}`;
  };

  const handleDeleteUser = async (id) => {
    if (confirm('Bạn chắc chắn muốn xóa vĩnh viễn người dùng này khỏi hệ thống không?')) {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch(`/api/user/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        alert(data.message);
        if (response.ok) {
          // Tải lại danh sách sau khi xóa thành công mà không cần f5 trang
          loadUsers(token);
        }
      } catch (error) {
        console.error('Lỗi khi thực thi xóa người dùng:', error);
      }
    }
  };

  return (
    <div className="bg-[#FBFCFE] min-h-screen font-sans antialiased">
      {/* Reusable Navbar Component */}
      <Navbar adminName={adminName} onLogout={handleLogout} />

      {/* Main Container */}
      <main className="max-w-[1200px] mx-auto px-5 pt-[115px] pb-10">
        
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">Hệ thống quản trị</h1>
            <p className="text-slate-500 text-sm mt-1">Chúc bạn một ngày làm việc hiệu quả và tràn đầy năng lượng.</p>
          </div>
          {/* Nút Logout phụ phía góc phải theo thiết kế Mockup */}
          <button 
            onClick={handleLogout}
            className="self-start sm:self-auto bg-white text-slate-600 border border-slate-200 px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 cursor-pointer transition-all hover:bg-slate-50 hover:border-slate-300"
          >
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>

        {/* Dynamic Stats Grid using Reusable StatCard Components */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <StatCard title="Tổng thành viên" value={stats.total} icon="fa-users" colorSchema="blue" />
          <StatCard title="Giảng viên" value={stats.teachers} icon="fa-chalkboard-teacher" colorSchema="amber" />
          <StatCard title="Học viên năng động" value={stats.students} icon="fa-user-graduate" colorSchema="green" />
          <StatCard title="Tổng khóa học" value={stats.courses} icon="fa-graduation-cap" colorSchema="purple" />
        </div>

        {/* Section Title */}
        <div className="mb-5">
          <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2.5">
            <i className="fas fa-list-ul text-blue-600"></i> Quản lý danh sách người dùng
          </h2>
        </div>

        {/* Table Area Wrapped in Rounded Container */}
        <div className="bg-white p-6 sm:p-8 rounded-[24px] border border-slate-100 shadow-[0_10px_20px_rgba(0,0,0,0.02)] overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-slate-400 text-xs font-bold uppercase tracking-wider px-6 py-4">ID Người dùng</th>
                <th className="text-slate-400 text-xs font-bold uppercase tracking-wider px-6 py-4">Họ và tên</th>
                <th className="text-slate-400 text-xs font-bold uppercase tracking-wider px-6 py-4">Email hệ thống</th>
                <th className="text-slate-400 text-xs font-bold uppercase tracking-wider px-6 py-4">Vai trò</th>
                <th className="text-slate-400 text-xs font-bold uppercase tracking-wider px-6 py-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center text-slate-500 py-14 text-sm font-medium">
                    <i className="fas fa-spinner fa-spin mr-2 text-lg text-blue-500"></i> Đang kết nối dữ liệu máy chủ...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-slate-500 py-14 text-sm">
                    Hệ thống chưa có người dùng nào.
                  </td>
                </tr>
              ) : (
                users.map(u => (
                  <UserTableRow 
                    key={u.id || u.email} 
                    user={u} 
                    onEdit={handleEditUser} 
                    onDelete={handleDeleteUser} 
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;