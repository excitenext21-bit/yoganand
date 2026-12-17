import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  X,
  Calendar,
  Clock,
  User,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';

interface ArticleItem {
  id: string;
  title: string;
  category: string;
  dotColor: string;
  pillClass: string;
  accentBorder: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string[];
  image: string;
}

interface NewsletterItem {
  title: string;
  subtitle: string;
  href: string;
}

const BLOG_ARTICLES: ArticleItem[] = [
  {
    id: 'selfless-service',
    title: 'Selfless Service: A Reversed Equation',
    category: 'Volunteer Reflection',
    dotColor: 'bg-[#e65100]',
    pillClass: 'bg-orange-50 text-[#e65100] border-orange-200',
    accentBorder: 'border-t-[#e65100]',
    date: 'June 14',
    readTime: '6 min read',
    author: 'Sonali Mittra – Kriyaban & Therapist, Gurgaon',
    excerpt:
      'Giving is, in fact, receiving. I recently experienced a deeper level of understanding of this age-old wisdom while volunteering in Vrindavan and Radhakund.',
    content: [
      'Giving is, in fact, receiving. We consider giving as something getting deducted from us, such as money, time, resources, etc; and receiving as an addition. What if there was a different reality to this age-old wisdom? A different point of view. I recently experienced a deeper level of understanding of this while doing volunteer work at the Yogananda Trust in Vrindavan and Radhakund.',
      'A group of volunteers had gathered from Delhi, Gurgaon, Pune, Kolkata, and Chennai to conduct a cleanliness drive in Radhakund. The Yogananda Trust organized us in small groups to clean the houses and courtyards of old, destitute, and physically infirm mothers, who are under the care of the Trust. I had signed up for it, encouraged by my Guru, Paramhansa Yogananda’s teachings on ‘Nishkam Karma’ (act of selfless service towards others without expecting rewards).',
      'We took our brooms, mops, washing powders, brushes and began the cleanliness drive. We played chants by our Guru and continued our work with as much devotion as possible. By the end of it, I was exhausted—right then, one of the resident mothers came with a plate full of Pakoras and with the brightest smile I have ever seen.',
      'Right at my breaking point, I had a deep realization. I was perceiving my actions as spending time and effort, overlooking what it was adding to my life: compassion, empathy, gratitude, and a deep sense of interconnectedness with the mothers, the volunteers, and the staff. I came back home feeling whole and grounded—I received far more than I gave.',
    ],
    image: '/images/blogs/blog-selfless-service.jpg',
  },
  {
    id: 'embracing-love-and-care',
    title: 'Embracing Love and Care: My Wonderful Experiences at the Yogananda Trust, Vrindavan',
    category: 'Seva Pilgrimage',
    dotColor: 'bg-[#c89317]',
    pillClass: 'bg-amber-50 text-[#b45309] border-amber-200',
    accentBorder: 'border-t-[#c89317]',
    date: 'Feb 16',
    readTime: '5 min read',
    author: 'Pihu, Volunteer',
    excerpt:
      'One of the most wonderful experiences I have had in my life are those attached to the Yogananda Trust at Vrindavan through Ananda Sangha.',
    content: [
      'One of the most wonderful experiences I have had in my life are those attached to the Yogananda Trust at Vrindavan. As a follower of Yogananda I was extremely fortunate to be introduced to the work and activities of this trust through Ananda Sangha. My first experience was to help organise a trip taking interested individuals to the Ashrams in Vrindavan to spend quality time with the elderly mothers and babas.',
      'The first trip to the various ashrams dissolved all apprehensions I may have had! All the residents were lovingly cared for by staff who literally treat each of them as family members. It was a delight to see that they all practiced energisation exercises, enjoyed fresh daily prasad, went to Katyayani Mandir during Durga Puja, and sang bhajans with harmoniums.',
      'Behind the scenes, the Trust looks after physiotherapy, emergency medical needs until their last breath, and even sacred Vedic last rites—along with clean bedding, sarees, and round-the-clock care. Whenever you can, take a trip to the Ashrams in Vrindavan, or volunteer remotely to connect with them.',
    ],
    image: '/images/blogs/blog-embracing-love.webp',
  },
  {
    id: 'making-old-woman-cry',
    title: 'Why I am happy about making this old woman cry?',
    category: 'Circle of Love',
    dotColor: 'bg-[#003896]',
    pillClass: 'bg-blue-50 text-[#003896] border-blue-200',
    accentBorder: 'border-t-[#003896]',
    date: 'Jan 4',
    readTime: '5 min read',
    author: 'Sunny Bhasin, Volunteer',
    excerpt:
      'Aarti Ma was left to wander homeless after the demise of her husband. Through weekly Circle of Love video calls, I found the greatest blessing—the love of a mother.',
    content: [
      'Aarti Ma, as she is fondly called, is a widow who was left to wander homeless by her own children and family after the demise of her husband. She now stays in group housing for widows in Vrindavan where food, clothing and medical needs are provided for through donations.',
      'An initiative launched in the pandemic allowed me to volunteer and serve not by money alone but by giving my time, energy, care and love. I started volunteering in August 2021 and have been spending about 10–15 minutes once a week over a video call.',
      'I usually talk about day-to-day things like what is cooking in meals, introducing my family—especially my 3-year-old daughter—and singing together some known Bengali songs like “Ekla chalo re” and Krishna chants; basically, sharing my life with her. In conversations, she always asks about me and my family’s wellbeing and is always giving blessings.',
      'The initiative aptly called the ‘Circle of Love’ allowed me to receive love manifold and I am ever so grateful for getting this opportunity. When I paid a surprise visit to her in Vrindavan, I found the greatest blessing — the love of a mother. Tears of joy followed and I am happy to be a part of them.',
    ],
    image: '/images/blogs/blog-old-woman-cry.jpg',
  },
  {
    id: 'channelling-love-phone',
    title: 'Channelling Love Over the Phone',
    category: 'Circle of Love',
    dotColor: 'bg-[#003896]',
    pillClass: 'bg-blue-50 text-[#003896] border-blue-200',
    accentBorder: 'border-t-[#003896]',
    date: 'Aug 18',
    readTime: '6 min read',
    author: 'Yogananda Trust',
    excerpt:
      '53 loving hearts connect every week via video calls with widow mothers in Vrindavan—conveying that “You are my own Maa, and I care for you.”',
    content: [
      'The loving embrace of a mother cradled our tiny form as we stepped into this world. Paramhansa Yogananda said: “In the temple of my earthly mother’s love I will worship the incarnated love of the Divine Mother.”',
      'Even when distance separates us, a phone call with a kind intention to convey our heart’s love can do wonders. Every week, volunteers in the Circle of Love initiative connect with widow mothers living under the care of Paramhansa Yogananda Public Charitable Trust in Vrindavan.',
      'Come Wednesday, volunteers and mothers eagerly await their call—chatting about food, weather, and family, singing Krishna and Shiv bhajans, reading stories from the Bhagavatam, and sharing laughter. Two volunteers call each mother every week so no Maa ever feels forgotten.',
      'The Circle of Love is all about channeling Divine love from one heart to another—creating a sense of oneness and joy for both volunteer and mother.',
    ],
    image: '/images/blogs/blog-channelling-love.png',
  },
  {
    id: 'difference-15-min-call',
    title: 'What Difference Can a 15-Minute Video Call Make?',
    category: 'Community Impact',
    dotColor: 'bg-[#002878]',
    pillClass: 'bg-[#F4F6FA] text-[#002878] border-[#003896]/20',
    accentBorder: 'border-t-[#002878]',
    date: 'Aug 19',
    readTime: '4 min read',
    author: 'Yogananda Trust',
    excerpt:
      'From dressing up with a bindi for her weekly video call to singing joyful bhajans—how 15 minutes of companionship transforms an abandoned mother’s life.',
    content: [
      'Volunteers across India share how deeply transformative a single 15-minute weekly video call becomes. Kavita Maa, confined to her bed, reads Bangla books for 4–5 hours daily and shares her wisdom warmly on every call. Shobha Maa dresses up with a beautiful bindi in anticipation of her volunteer’s call.',
      'Chintamani Maa tells stories of Lord Jagannath while volunteers sing Paramhansa Yogananda’s chants, and Savitri Maa’s face shines with devotion as they pray together.',
      'What starts as a simple 15-minute call blossoms into a sacred family bond—proving that love is a universal language understood by every heart.',
    ],
    image: '/images/blogs/blog-video-call.webp',
  },
];

const NEWSLETTERS: NewsletterItem[] = [
  {
    title: 'Yogananda Trust Newsletter, November',
    subtitle: 'Vrindavan Edition · PDF',
    href: '/newsletters/YOGANANDA_TRUST_VRINDAVAN_NEWSLETTER_NOVEMBER-1.pdf',
  },
  {
    title: 'Vrindavan Newsletter, October 2022',
    subtitle: 'October 2022 · PDF',
    href: '/newsletters/VRINDAVAN_NEWSLETTER_OCT-2022.pdf',
  },
  {
    title: 'Vrindavan Newsletter, September 2022',
    subtitle: 'September 2022 · PDF',
    href: '/newsletters/VRINDAVAN_NEWSLETTER_SEP_2022.pdf',
  },
  {
    title: 'Vrindavan Newsletter, August 2022',
    subtitle: 'August 10, 2022 · PDF',
    href: '/newsletters/VRINDAVAN_NEWSLETTER_August-10th-2022.pdf',
  },
  {
    title: 'Newsletter, May–June',
    subtitle: 'May–June Edition · PDF',
    href: '/newsletters/newsletter-may-june.pdf',
  },
  {
    title: 'Newsletter, January',
    subtitle: 'January Edition · PDF',
    href: '/newsletters/January-Newsletter.pdf',
  },
  {
    title: 'Newsletter, June 2021',
    subtitle: 'June 2021 · PDF',
    href: '/newsletters/pypct-june-2021-newsletter.pdf',
  },
];

export const NewsAndBlogsPage: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const featuredArticle = BLOG_ARTICLES[0];
  const latestSidebarPosts = BLOG_ARTICLES.slice(1, 5);

  const postsPerPage = 3;
  const totalPages = Math.ceil(BLOG_ARTICLES.length / postsPerPage);
  const paginatedPosts = BLOG_ARTICLES.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  return (
    <div className="bg-white min-h-screen text-[#18181b]">
      {/* 1. Featured Blog + Latest Post Sidebar */}
      <section className="pt-24 sm:pt-28 pb-12 sm:pb-14 min-h-[450px] lg:min-h-[500px] flex items-center px-4 bg-gradient-to-b from-[#f4f8fe] via-[#f8fbff] to-white border-b border-blue-100/80">
        <div className="site-container w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 8 Cols: Large Featured Card */}
            <article
              onClick={() => setSelectedArticle(featuredArticle)}
              className="lg:col-span-8 relative rounded-3xl overflow-hidden bg-slate-900 min-h-[360px] sm:min-h-[430px] cursor-pointer group shadow-lg shadow-blue-950/10"
            >
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="absolute inset-0 w-full h-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-9 space-y-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-amber-300 text-[11px] font-bold uppercase tracking-wider font-sans drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                    <span className={`w-2 h-2 rounded-full ${featuredArticle.dotColor}`} />
                    <span>{featuredArticle.category}</span>
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight font-heading m-0 max-w-2xl group-hover:text-amber-300 transition-colors drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                  {featuredArticle.title}
                </h1>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-white font-sans">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <User className="w-3.5 h-3.5 text-amber-300" />
                      {featuredArticle.author}
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-amber-300">{featuredArticle.date}</span>
                  </div>
                  <span className="text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
                    Read Story →
                  </span>
                </div>
              </div>
            </article>

            {/* Right 4 Cols: Latest Post List */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-4 bg-white rounded-3xl p-5 sm:p-6 border border-blue-100 shadow-xs">
              <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#003896] font-heading m-0 border-l-4 border-[#e65100] pl-3">
                  Latest post
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#003896]">
                  Seva Stories
                </span>
              </div>

              <div className="space-y-3.5 flex-1 flex flex-col justify-between">
                {latestSidebarPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => setSelectedArticle(post)}
                    className="group flex items-center gap-3.5 cursor-pointer p-2 -mx-2 rounded-2xl border border-transparent hover:bg-[#f4f8fe] hover:border-blue-100 transition-all"
                  >
                    <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#003896]">
                        {post.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#0f172a] group-hover:text-[#003896] transition-colors leading-snug line-clamp-2 m-0 font-heading">
                        {post.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 font-sans">
                        <span className="font-semibold text-[#0f172a] truncate max-w-[140px]">
                          {post.author}
                        </span>
                        <span>•</span>
                        <span className="font-medium text-[#e65100]">{post.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stories & Reflections 3-Column Grid + Prev/Next Arrows & Pagination */}
      <section className="py-10 sm:py-14 px-4 bg-gradient-to-b from-white to-[#f4f8fe]/60">
        <div className="site-container space-y-8">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#e65100]">
                From Vrindavan &amp; Beyond
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#003896] font-heading m-0">
                Stories &amp; Reflections
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] m-0 font-sans">
                Real blog posts and updates from Vrindavan, newest first.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous posts"
                onClick={() => setCurrentPage((p) => (p > 1 ? p - 1 : totalPages))}
                className="w-9 h-9 rounded-full border border-[#003896]/25 flex items-center justify-center text-[#003896] hover:bg-[#003896] hover:text-white transition-colors cursor-pointer bg-white shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next posts"
                onClick={() => setCurrentPage((p) => (p < totalPages ? p + 1 : 1))}
                className="w-9 h-9 rounded-full border border-[#003896]/25 flex items-center justify-center text-[#003896] hover:bg-[#003896] hover:text-white transition-colors cursor-pointer bg-white shadow-xs"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {paginatedPosts.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className={`group bg-white rounded-2xl border border-blue-100/90 border-t-4 ${article.accentBorder} overflow-hidden hover:shadow-xl hover:shadow-blue-950/10 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between p-4`}
              >
                <div className="space-y-4">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-blue-50">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#003896] font-sans">
                      <span className={`w-2 h-2 rounded-full ${article.dotColor}`} />
                      <span>{article.category}</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0f172a] group-hover:text-[#003896] transition-colors leading-snug m-0 font-heading">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed line-clamp-3 m-0 font-sans">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-blue-100/70 flex items-center justify-between gap-2 text-xs font-sans">
                  <div className="min-w-0 flex items-center gap-1.5 text-slate-500">
                    <span className="font-semibold text-[#0f172a] truncate max-w-[150px]">
                      {article.author}
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-[#003896] shrink-0">{article.date}</span>
                  </div>
                  <span className="font-bold text-[#e65100] group-hover:translate-x-0.5 transition-transform shrink-0">
                    Read →
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Centered Pagination */}
          <div className="pt-4 flex items-center justify-between border-t border-blue-100">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => setCurrentPage((p) => (p > 1 ? p - 1 : totalPages))}
              className="p-2 text-[#003896] hover:bg-blue-50 rounded-full transition-colors cursor-pointer bg-transparent border-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                const active = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-full text-xs font-bold transition-colors cursor-pointer border-0 ${
                      active
                        ? 'bg-[#003896] text-white shadow-sm'
                        : 'bg-white text-[#003896] hover:bg-blue-50 border border-blue-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next page"
              onClick={() => setCurrentPage((p) => (p < totalPages ? p + 1 : 1))}
              className="p-2 text-[#003896] hover:bg-blue-50 rounded-full transition-colors cursor-pointer bg-transparent border-0"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. News & Newsletters Archive (Locally Hosted PDFs) */}
      <section className="py-12 sm:py-16 px-4 bg-[#F4F6FA] border-t border-slate-200/80">
        <div className="site-container space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 border-b border-slate-200/80">
            <div className="lg:col-span-6">
              <h2 className="main-heading !font-normal tracking-[-0.02em] text-[#0f172a] font-heading leading-[1.2] m-0">
                News &amp; Newsletters
              </h2>
            </div>
            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <p className="text-[#475569] text-sm sm:text-[15px] leading-relaxed max-w-md m-0 font-sans">
                A joyful look at the lives of our mothers and everything happening in Vrindavan. Download or read our archived Trust newsletters below.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-200/80 overflow-hidden shadow-xs">
            {NEWSLETTERS.map((nl) => (
              <div
                key={nl.href}
                className="px-5 sm:px-6 py-4 hover:bg-[#f4f8fe]/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#f4f8fe] text-[#003896] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#0f172a] leading-snug font-heading m-0">
                      {nl.title}
                    </h3>
                    <span className="block text-xs sm:text-[13px] font-medium text-[#64748b] font-sans">
                      {nl.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center sm:justify-end gap-4 shrink-0 pl-13 sm:pl-0">
                  <a
                    href={nl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#003896] hover:text-[#002878] no-underline"
                  >
                    <span>Read PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={nl.href}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F6FA] hover:bg-[#003896] text-[#003896] hover:text-white text-xs sm:text-[13px] font-semibold transition-colors no-underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001a4d]/75 backdrop-blur-xs">
          <div className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-blue-200 animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-10 w-9 h-9 bg-[#003896] text-white rounded-full flex items-center justify-center hover:bg-[#e65100] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="space-y-3 bg-[#f4f8fe] p-5 rounded-2xl border border-blue-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#003896]">
                  <span className={`w-2 h-2 rounded-full ${selectedArticle.dotColor}`} />
                  <span>{selectedArticle.category}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003896] leading-snug font-heading m-0">
                  {selectedArticle.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 font-sans">
                  <span className="flex items-center gap-1 font-medium text-[#0f172a]">
                    <User className="w-3.5 h-3.5 text-[#003896]" /> {selectedArticle.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#e65100]" /> {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#003896]" /> {selectedArticle.readTime}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-md">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full max-h-[360px] object-cover object-[center_20%]"
                />
              </div>

              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-sans">
                {selectedArticle.content.map((para, idx) => (
                  <p key={idx} className="m-0">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
