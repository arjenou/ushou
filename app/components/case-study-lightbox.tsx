"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface CaseStudyLightboxProps {
  image?: string
  name: string
  title: string
  description: string
  details: string
}

export function CaseStudyLightbox({
  image,
  name,
  title,
  description,
  details,
}: CaseStudyLightboxProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {image ? (
          <button
            type="button"
            aria-label={`${name}の詳細を見る`}
            className="w-40 h-56 sm:w-48 sm:h-64 lg:w-56 lg:h-72 overflow-hidden rounded-xl shadow-md cursor-pointer transition-transform hover:scale-105"
          >
            <Image
              src={image}
              alt={name}
              width={224}
              height={288}
              className="w-full h-full object-cover"
            />
          </button>
        ) : (
          <Button type="button" variant="outline" aria-label={`${name}の詳細を見る`}>
            詳細を見る
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className={cn("max-h-[90vh] p-0 gap-0", image && "sm:max-w-[900px] md:h-[80vh]")}>
        {image && (
          <div className="relative w-6 h-6 ml-auto mr-2 mt-2 md:hidden" aria-hidden="true">
            <X className="absolute cursor-pointer text-white drop-shadow-lg" />
          </div>
        )}
        <div className={image ? "flex flex-col md:grid md:grid-cols-2 h-full max-h-[90vh] md:max-h-full" : "min-h-0"}>
          {image && (
            <div className="relative w-full md:h-full">
              <div className="md:hidden w-full h-full flex items-center justify-center p-4">
                <div className="relative w-full" style={{ maxWidth: '60%', aspectRatio: '3/4' }}>
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
              <div className="hidden md:block h-full">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}
          <div className={cn("overflow-y-auto bg-white", image ? "flex-1 p-4 md:p-6" : "max-h-[90vh] p-6 pr-10")}>
            <DialogTitle className="text-2xl font-bold leading-normal tracking-normal mb-2">{title}</DialogTitle>
            <h3 className="text-xl mb-4">{name}</h3>
            <DialogDescription className="text-base text-gray-600 mb-6">{description}</DialogDescription>
            <div className="prose max-w-none">
              <p className="whitespace-pre-line">{details}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
