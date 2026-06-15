import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar'; // Sử dụng file Navbar.jsx của bạn
import StatCard from '../components/StatCard'; // Sử dụng StatCard chung
import CourseCard from '../components/CourseCard';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State quản lý số liệu thống kê cho học viên
  const [stats, setStats] = useState({
    coursesCount: 0,
    completedQuizzes: 0,
    gpa: '0.0'
  });

  useEffect(() => {
    // Kiểm tra quyền truy cập (Auth Guard)
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!userStr || !token) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userStr);
      const userRole = parsedUser.role ? parsedUser.role.trim() : "";

      if (userRole !== 'Học viên') {
        alert("Bạn không có quyền truy cập vào khu vực dành cho Học viên.");
        navigate('/');
        return;
      }

      setUser(parsedUser);
      fetchDashboardData(token, parsedUser.id);

    } catch (error) {
      console.error("Lỗi xác thực người dùng:", error);
      localStorage.clear();
      navigate('/login');
    }
  }, [navigate]);

  const fetchDashboardData = async (token, userId) => {
    try {
      setLoading(true);
      // Giả lập dữ liệu phản hồi từ API tương thích với cấu trúc HTML cũ của bạn
      setTimeout(() => {
        setStats({
          coursesCount: 2,
          completedQuizzes: 5,
          gpa: '9.0'
        });
        
        setCourses([
          { id: 1, title: 'Lập trình Web nâng cao với Node.js', image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600', progress: 60 },
          { id: 2, title: 'Cấu trúc dữ liệu và Giải thuật cơ bản', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=600', progress: 35 }
        ]);
        setLoading(false);
      }, 400);
    } catch (error) {
      console.error("Lỗi tải dữ liệu học tập:", error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FBFCFE] min-h-screen font-sans antialiased">
      {/* Gắn Navbar của bạn vào đây */}
      <Navbar user={user} />

      <main className="max-w-[1200px] mx-auto px-4 pt-8 pb-12">
        
        {/* Welcome Banner */}
        <section className="mb-8">
          <div className="bg-white p-6 sm:p-8 rounded-[20px] border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.01)] flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">
                Chào mừng trở lại, <span className="text-blue-600">{user?.name || 'Học viên'}</span>! 👋
              </h1>
              <p className="text-gray-500 text-sm mt-1.5">
                Sẵn sàng để tiếp tục lộ trình học tập của bạn hôm nay chưa?
              </p>
            </div>
            <div>
              <span className="inline-block bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-blue-100">
                Học viên
              </span>
            </div>
          </div>
        </section>

        {/* Áp dụng StatCard chung với các định dạng colorSchema linh hoạt */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <StatCard 
            title="Khóa học tham gia" 
            value={stats.coursesCount} 
            icon="fa-book-reader" 
            colorSchema="blue" 
          />
          <StatCard 
            title="Bài tập hoàn thành" 
            value={stats.completedQuizzes} 
            icon="fa-tasks" 
            colorSchema="green" 
          />
          <StatCard 
            title="Điểm trung bình" 
            value={stats.gpa} 
            icon="fa-star" 
            colorSchema="amber" 
          />
        </section>

        {/* Danh sách khóa học */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-extrabold text-gray-800 tracking-tight flex items-center gap-2.5">
              <i className="fas fa-graduation-cap text-blue-600"></i> Khóa học đang học
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-16 text-gray-400 text-sm font-medium">
                <i className="fas fa-spinner fa-spin mr-2 text-blue-600 text-base"></i> Đang tải dữ liệu học tập...
              </div>
            ) : courses.length === 0 ? (
              <div className="col-span-full text-center py-14 text-gray-400 text-sm bg-white rounded-2xl border border-dashed border-gray-200">
                Bạn chưa tham gia khóa học nào trong học kỳ này.
              </div>
            ) : (
              courses.map((item) => (
                <CourseCard key={item.id} course={item} />
              ))
            )}
          </div>
        </section>

      </main>
    </div>
  );
};

export default StudentDashboard;