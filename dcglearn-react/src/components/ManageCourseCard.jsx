import React from 'react';
import { useNavigate } from 'react-router-dom';

const ManageCourseCard = ({ course, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
          <i className="fas fa-book text-xl"></i>
        </div>
        <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">
          ID: {course.course_id}
        </span>
      </div>

      <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-1">{course.title}</h3>
      <p className="text-gray-500 text-sm line-clamp-2 mb-6 h-10">{course.description}</p>

      <div className="flex gap-3 pt-4 border-t border-gray-50">
        <button 
          onClick={() => navigate(`/edit-course/${course.course_id}`)}
          className="flex-1 py-2.5 bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2"
        >
          <i className="far fa-edit"></i> Sửa
        </button>
        <button 
          onClick={() => onDelete(course.course_id)}
          className="flex-1 py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-2"
        >
          <i className="far fa-trash-alt"></i> Xóa
        </button>
      </div>
    </div>
  );
};

export default ManageCourseCard;