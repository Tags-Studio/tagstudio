import Image from "next/image"
import Link from "next/link"
import { getProjectsByServiceSlug } from "@/lib/portfolioData"
import { whatsappUrl } from "@/lib/inquiries"

export default function DatesPackaging() {
  const [hero, ...examples] = getProjectsByServiceSlug("dates-packaging-design")
  return (
    <article className="mx-auto max-w-6xl px-5 pb-16">
      <section id="overview" className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:py-20">
        <div>
          <Link href="/services/dates-packaging-design" className="font-bold text-primary underline">تصميم علب التمور</Link>
          <h1 className="mt-5 text-4xl font-black leading-snug sm:text-6xl">تغليف تمور الأمين</h1>
          <p className="mt-5 text-lg leading-9 text-muted-foreground">
            كيف تبدو العلامة على علبة هدايا طويلة وعبوة صغيرة للوجبات الخفيفة؟ شاهد تطبيق الشعار والألوان على خمسة نماذج من منتجات الأمين للتمور.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a href="#contact" className="apple-button px-6 py-3">اطلب عرض سعر للتغليف</a>
            <a href="#after" className="font-semibold text-primary underline">شاهد النماذج</a>
          </div>
        </div>
        <Image priority src={hero.imageUrl} alt={hero.title} width={580} height={460} sizes="(max-width: 1024px) 95vw, 540px"
          className="aspect-[5/4] w-full rounded-3xl border bg-white object-contain" />
      </section>
      <section id="before" className="max-w-3xl py-8">
        <h2 className="text-2xl font-bold">قبل التصميم، ما الذي يتغيّر بين العبوات؟</h2>
        <p className="mt-4 leading-8">تختلف مساحة واجهة العلبة حسب الوزن وشكل القالب. في علبة الهدية يظهر الشعار على الغطاء، وفي الخلطات يظهر اسم المنتج وصورته على الواجهة الرأسية.</p>
      </section>
      <section id="after" className="py-8">
        <h2 className="text-3xl font-bold">تفاصيل العبوات</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {examples.map((item, index) => (
            <figure key={item.id} id={["line-daily", "line-gift", "line-luxury"][index]} className="overflow-hidden rounded-3xl border bg-card">
              <Image src={item.imageUrl} alt={item.title} width={540} height={405} sizes="(max-width: 640px) 95vw, 50vw"
                className="aspect-[4/3] w-full bg-white object-contain" />
              <figcaption className="p-5 font-bold">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="results" className="py-8">
        <h2 className="text-2xl font-bold">من علبة واحدة إلى مجموعة منتجات</h2>
        <p className="mt-4 max-w-3xl leading-8">قارن بين مكان الشعار، وحجم اسم الصنف، والمساحة المخصصة لصورة المنتج. عند طلب مجموعة عبوات، حدّد العناصر المشتركة وما يختلف بين الأصناف والمقاسات.</p>
      </section>
      <section id="contact" className="mt-6 rounded-3xl bg-secondary p-7 sm:p-12">
        <h2 className="text-3xl font-bold">ما مقاسات عبواتك؟</h2>
        <p className="my-5 leading-8">أرسل عدد الأصناف والأوزان وموعد الطباعة. إذا كان لديك قالب قص من المطبعة، شاركه عبر واتساب.</p>
        <div className="flex flex-wrap items-center gap-6">
          <Link className="apple-button px-6 py-3" href="/#contact-form">اطلب عرض سعر</Link>
          <a className="font-bold text-primary underline" href={whatsappUrl + "?text=" + encodeURIComponent("أرغب في تصميم عبوات تمور")} target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a>
        </div>
      </section>
    </article>
  )
}
