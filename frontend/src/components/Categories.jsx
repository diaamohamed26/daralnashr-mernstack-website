import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'روايات', color: 'bg-[#0F172A]' },
  { id: 2, name: 'علوم', color: 'bg-green-700' },
  { id: 3, name: 'تاريخ', color: 'bg-blue-700' },
  { id: 4, name: 'تكنولوجيا', color: 'bg-purple-700' },
  { id: 5, name: 'تطوير الذات', color: 'bg-yellow-700' },
  { id: 6, name: 'فن و ثقافة', color: 'bg-pink-700' },
];

export default function Categories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-10 text-3xl font-bold text-gray-900 text-center">التصنيفات</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/categories/${cat.id}`} 
              className={`${cat.color} rounded-xl py-6 text-center text-white font-semibold hover:scale-105 transition-transform`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}