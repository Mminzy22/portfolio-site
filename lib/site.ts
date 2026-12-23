import type { Metadata } from "next"
import { profile } from "@/data/profile"

export const SITE_URL = "https://portfolio-site-eight-zeta.vercel.app"

// 검색 결과와 링크 미리보기에 쓰는 정보. 페이지마다 제목, 설명, 주소만 다름
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "ko_KR", siteName: profile.name, title, description, url: path, images: ["/og.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  }
}
