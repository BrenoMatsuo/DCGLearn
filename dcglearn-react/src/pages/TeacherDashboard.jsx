import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TeacherCourseCard from '../components/TeacherCourseCard';
import Footer from '../components/Footer';

const TeacherDashboard = () => {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!token || !userStr) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(userStr);
    // Kiểm tra quyền Giảng viên
    if (userData.role !== 'Teacher' && userData.role !== 'Giảng viên') {
      alert("Bạn không có quyền truy cập khu vực giảng dạy!");
      navigate('/dashboard');
      return;
    }

    setUser(userData);
    fetchTeacherCourses();
  }, [navigate]);

  const fetchTeacherCourses = async () => {
    try {
      // API này giả định lấy danh sách khóa học do chính giảng viên này tạo
      const response = await fetch('/api/courses/all'); 
      const data = await response.json();
      if (response.ok) {
        setCourses(data.courses || []);
      }
    } catch (error) {
      console.error("Lỗi lấy dữ liệu:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FBFCFE] flex flex-col font-['Inter']">
      <Navbar user={user} />

      <main className="container mx-auto px-4 py-10 flex-grow">
        {/* Welcome Banner */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-blue-200">
              <i className="fas fa-chalkboard-teacher"></i>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                Xin chào, Thầy/Cô <span className="text-blue-600">{user.name}</span>
              </h1>
              <p className="text-gray-500 mt-1">Hệ thống quản lý bài giảng chuyên nghiệp.</p>
            </div>
          </div>
          {/* KHU VỰC CÁC NÚT BẤM */}
  <div className="flex flex-wrap gap-3">
    {/* Nút 1: Dẫn đến trang quản lý (Sửa/Xóa) */}
  <Link 
    to="/manage-courses"
    className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-all"
  >
    <i className="fas fa-tasks"></i>
    Quản lý bài giảng
  </Link>

  {/* Nút 2: Dẫn đến trang tạo mới */}
  <Link 
    to="/create-course"
    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all hover:shadow-xl hover:shadow-blue-100"
  >
    <i className="fas fa-plus-circle"></i>
    Tạo khóa học mới
  </Link>
</div>
</div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
            <h2 className="text-xl font-bold text-gray-800">Khóa học đang giảng dạy</h2>
          </div>
          <div className="flex gap-2">
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 transition-colors shadow-sm">
              <i className="fas fa-th-large"></i>
            </button>
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 transition-colors shadow-sm">
              <i className="fas fa-list"></i>
            </button>
          </div>
        </div>

        {/* Courses List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {courses.map(course => (
              <TeacherCourseCard key={course.course_id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-folder-plus text-3xl text-gray-300"></i>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Chưa có bài giảng nào</h3>
            <p className="text-gray-500 mt-2">Bắt đầu chia sẻ kiến thức bằng cách tạo khóa học đầu tiên.</p>
            <Link to="/create-course" className="mt-6 inline-block text-blue-600 font-bold hover:underline">
              Tạo ngay bây giờ &rarr;
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default TeacherDashboard;