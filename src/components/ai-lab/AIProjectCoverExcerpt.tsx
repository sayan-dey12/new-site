import { AIElement } from "@/types/ai-lab"
import Image from "next/image"


export default function AIProjectCoverExpert({ aiElement }: { aiElement: AIElement }){
    return(
        <>
        {aiElement.coverImage && (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted/30 mb-8">
                <Image
                  src={aiElement.coverImage}
                  alt={aiElement.title || "AI Project cover"}
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 760px"
                  className="object-contain"
                  priority
                />
              </div>
            )}
        
              {aiElement.excerpt && (
                <p className="font-kalam-hand text-lg text-muted-foreground mb-8">
                  {aiElement.excerpt}
                </p>
              )}
        </>
    )
}