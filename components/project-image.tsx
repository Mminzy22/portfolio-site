"use client"

import { useState } from "react"
import Image from "next/image"

interface ProjectImageProps {
  src: string
  alt: string
  fill?: boolean
  fit?: "cover" | "contain"
  // 첫 화면에 바로 보이는 이미지만 true로 (먼저 불러옴)
  priority?: boolean
  sizes?: string
}

export default function ProjectImage({ src, alt, fill = true, fit = "cover", priority = false, sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" }: ProjectImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [isError, setIsError] = useState(false)

  const handleError = () => {
    if (!isError) {
      setImgSrc("/placeholder.svg?height=400&width=600")
      setIsError(true)
    }
  }

  if (fill) {
    return (
      <Image
        src={imgSrc || "/placeholder.svg?height=400&width=600"}
        alt={alt}
        fill
        className={fit === "contain" ? "object-contain" : "object-cover"}
        onError={handleError}
        sizes={sizes}
        priority={priority}
      />
    )
  }

  return (
    <Image
      src={imgSrc || "/placeholder.svg?height=400&width=600"}
      alt={alt}
      width={800}
      height={0}
      style={{ width: "100%", height: "auto" }}
      className="rounded-[var(--pf-r)]"
      onError={handleError}
      priority={priority}
    />
  )
}
