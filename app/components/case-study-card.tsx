import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CaseStudyLightbox } from "./case-study-lightbox"

const caseStudy = {
  name: "陽葵ひまり",
  image: "/images/success/s1.jpg",
  title: "ライブ配信事例",
  description: "ゼロからスタートで短期間で上位進出",
  details: `ライブ配信では経験なく、ゼロからスタートでしたが、2ヵ⽉⽬に投げ銭のコイン数が200万超え、イベント上位に進出しています。
またはtiktokファンの集客により、ソロ対⾯ライブーや、物販販売などのリアルイベント企画も実施しております。
これからはIP影響⼒をUpさせるために、動画投稿に⼒を⼊れていきます。`,
}

export default function CaseStudyCard() {
  return (
    <div className="mx-auto max-w-sm px-4">
      <Card className="transition-shadow hover:shadow-lg">
        <CardHeader className="text-center">
          <CardDescription className="text-lg font-medium">{caseStudy.title}</CardDescription>
          <CardTitle className="mb-4 text-xl">{caseStudy.name}</CardTitle>
          <div className="mb-4 flex justify-center">
            <CaseStudyLightbox {...caseStudy} />
          </div>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-4 text-gray-600">{caseStudy.description}</p>
          <Badge className="bg-green-100 text-green-800">事例</Badge>
        </CardContent>
      </Card>
    </div>
  )
}
