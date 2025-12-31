import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'أحمد سامي',
    role: 'قارئ',
    message: 'أفضل دار نشر تعاملت معها، الكتب متنوعة والجودة ممتازة!',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 2,
    name: 'سارة محمد',
    role: 'مؤلفة',
    message: 'خدمة النشر كانت سهلة وسريعة، أوصي بها لجميع المؤلفين.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 3,
    name: 'محمود حسن',
    role: 'قارئ',
    message: 'منصة رائعة للقراءة واكتشاف الكتب الجديدة باستمرار.',
    avatar: 'https://randomuser.me/api/portraits/men/56.jpg'
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-12 text-3xl font-bold text-gray-900 text-center">آراء العملاء</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{t.name}</h3>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-700">"{t.message}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}