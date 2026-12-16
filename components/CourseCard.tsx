import { SmartLink } from "@/components/ui/SmartLink";
import Image from "next/image";
import { Clock, Globe } from "lucide-react";

interface CourseCardProps {
  title: string;
  badge: string;
  duration?: string;
  mode: string;
  price?: string;
  imageSrc: string;
  detailsHref?: string;
  applyHref: string;
}

export default function CourseCard({
  title,
  badge,
  duration,
  mode,
  price,
  imageSrc,
  detailsHref,
  applyHref,
}: CourseCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      {/* Course Image */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          loading="lazy"
          decoding="async"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow space-y-4">
        {/* Badge */}
        <span className="inline-block px-3 py-1 text-xs font-normal rounded-lg bg-slate-100 text-slate-950 w-max border border-slate-200">
          {badge}
        </span>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-normal text-slate-950 leading-snug line-clamp-2 min-h-[3.25rem] flex items-center">
          {title}
        </h3>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-950 font-normal">
          {duration && (
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-800" />
              <span>{duration}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-slate-800" />
            <span>{mode}</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-slate-200" />

        {/* Bottom price and actions */}
        <div className="mt-auto flex items-center justify-between pt-2">
          {/* Price */}
          <span className="text-xl font-normal text-slate-950">
            {price || ""}
          </span>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {detailsHref && (
              <SmartLink
                href={detailsHref}
                className="px-3 sm:px-4 py-2 border border-slate-300 hover:border-slate-400 text-slate-950 font-normal text-xs rounded-lg transition-colors bg-white hover:bg-slate-50"
              >
                Details
              </SmartLink>
            )}
            <SmartLink
              href={applyHref}
              className="px-3 sm:px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-medium text-xs rounded-lg transition-colors"
            >
              Apply
            </SmartLink>
          </div>
        </div>
      </div>
    </div>
  );
}
