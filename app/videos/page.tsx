import Image from "next/image";
import { CardBody, CardRoot, CardTitle } from "@chakra-ui/react";
import { socialLinks } from "../_site/config";
import { recommendedVideos } from "./videos";

export const metadata = {
  title: "Videos",
  description: "Videos on arbitrary code execution in Generation 1 and 2 Pokémon games",
};

export default function VideosPage() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-medium">Videos</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="mb-8">
          Recommended videos from my{" "}
          <a href={socialLinks.youtube} target="_blank">
            YouTube channel
          </a>
          .
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {recommendedVideos.map((video) => (
          <CardRoot key={video.id} asChild bg="transparent" overflow="hidden">
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
                alt=""
                width={320}
                height={180}
                unoptimized
                className="w-full h-auto"
              />
              <CardBody>
                <CardTitle as="h2" fontSize="md" fontWeight="medium">
                  {video.title}
                </CardTitle>
              </CardBody>
            </a>
          </CardRoot>
        ))}
      </div>
    </section>
  );
}
