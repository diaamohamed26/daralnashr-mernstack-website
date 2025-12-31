import React from 'react';

export default function AboutUs() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-6 text-3xl font-bold text-gray-900 text-center">من نحن</h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-12">
          نحن دار نشر تهدف إلى إثراء المكتبة العربية والعالمية بأفضل الكتب
          في مختلف المجالات. نقدم منصة احترافية للمؤلفين لنشر أعمالهم
          والوصول إلى القراء بسهولة وفعالية.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80"
            alt="دار نشر"
            className="rounded-xl shadow-lg w-full h-72 object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
            alt="كتب"
            className="rounded-xl shadow-lg w-full h-72 object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gray-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">رؤيتنا</h3>
            <p className="text-gray-600">
              أن نكون منصة رائدة للمحتوى الثقافي والأدبي والبحث العلمي
              لجميع القراء والكتاب.
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">مهمتنا</h3>
            <p className="text-gray-600">
              توفير تجربة نشر سلسة للمؤلفين وتقديم محتوى ذو جودة عالية
              للقراء.
            </p>
          </div>
          <div className="text-center p-6 bg-gray-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">قيمنا</h3>
            <p className="text-gray-600">
              الاحترافية، الابتكار، الشفافية، ودعم المواهب الشابة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}