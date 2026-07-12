// ده component مسئول عن تحديد عرض المحتوى في كل الصفحات

type Props = {
  children: React.ReactNode;
};

export default function Container({ children }: Props) {
  return (

    // mx-auto → يوسّط المحتوى
    // max-w-7xl → أقصى عرض احترافي للمواقع
    // px-4 → padding صغير للموبايل
    // lg:px-8 → padding أكبر للشاشات الكبيرة
    <div className="max-w-7xl mx-auto px-4 lg:px-8">
      {children}
    </div>

  );
}