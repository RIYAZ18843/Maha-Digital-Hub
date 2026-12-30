import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { HEAD_OFFICE_INFO } from '../../data';

export default function HeadOfficeMapSection() {
  return (
    <section className="border-t border-slate-200/70 bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-9 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Head Office
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div className="space-y-2 border-b border-slate-100 pb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#0A1322]">
                Call / WhatsApp
              </h3>
              <a
                href={HEAD_OFFICE_INFO.phoneHref}
                className="block text-[15px] font-semibold text-[#4F46E5] hover:underline"
              >
                {HEAD_OFFICE_INFO.phoneDisplay}
              </a>
              <a
                href={HEAD_OFFICE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="space-y-2 border-b border-slate-100 pb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#0A1322]">Email Us</h3>
              <a
                href={HEAD_OFFICE_INFO.emailHref}
                className="block text-[14.5px] font-medium text-[#4B5563] hover:text-[#4F46E5]"
              >
                {HEAD_OFFICE_INFO.email}
              </a>
            </div>

            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#0A1322]">Location</h3>
              <p className="text-[14.5px] leading-relaxed text-[#4B5563]">
                {HEAD_OFFICE_INFO.location}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#0A1322]">
                Office Timing
              </h3>
              <p className="text-[14.5px] text-[#4B5563]">
                {HEAD_OFFICE_INFO.timing}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2 shadow-xl shadow-indigo-950/10">
            <iframe
              title="Maha Digital Hub — Vidyanagar, Hyderabad"
              src={HEAD_OFFICE_INFO.mapEmbedUrl}
              className="h-[340px] w-full rounded-2xl border-0 sm:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
