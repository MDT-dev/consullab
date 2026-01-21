// app/blog/[slug]/BlogPostContent.tsx
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { IoIosArrowBack } from 'react-icons/io';
import { useTypedTranslations } from '@/hooks/useTypedTranslations';
import type { IBlogPost } from '@/types/BlogPost';
import { formatDate } from '@/lib/FormatDate';

interface Props {
    post: IBlogPost;
}

export default function BlogPostContent({ post }: Props) {
    const t = useTypedTranslations('DetailsBlog');

    return (
        <>
            <section className="containerConssulab flex flex-col justify-center items-center w-full top-margin">
                {/* Conteúdo do cabeçalho do post */}
                <div className="flex w-full lg:max-w-[800px] h-auto flex-col justify-center items-center gap-8">
                    <div className="justify-start items-center gap-2.5 inline-flex">
                        <Link
                            href={"/blog"}
                            className="flex gap-2 items-center text-[#091622] text-base font-semibold leading-normal font-montserrat"
                        >
                            <IoIosArrowBack />
                            {t("button_text")}
                        </Link>
                    </div>
                    <div className="self-stretch flex-col justify-start items-center gap-4 flex">
                        <h1 className="self-stretch text-center text-[#091622] text-[28px] lg:text-5xl font-bold leading-[39.20px] lg:leading-[67.20px] font-montserrat">
                            {post?.title}
                        </h1>
                        <p className="self-stretch text-center italic text-[#cb935d] text-xl font-normal leading-7 font-inter">
                            {new Date(post.createdAt).toLocaleString()}
                        </p>
                    </div>
                </div>
            </section>

            <figure className="containerConssulab flex flex-col justify-center items-end h-[200px] sm:h-[635px]">
                <Image
                    className="bg-cover bg-center w-full h-full"
                    alt="Blog da Cosullab"
                    src={post.coverImage.url}
                    style={{ objectFit: 'cover' }}
                    width={800}
                    height={635}
                />
            </figure>

            <section className="containerblog flex-col justify-start items-start gap-6 inline-flex mt-10">
                {/* Conteúdo do artigo */}
                <h2 className=" text-[#cb935d] text-5xl font-bold font-montserrat leading-[67.20px]">
                    {t("article_intro")}
                </h2>
                <article className="self-stretch flex-col justify-start items-start gap-4 flex">
                    <div className="self-stretch text-[#091622] text-sm sm:text-base md:text-lg font-normal leading-[27px] font-inter"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
                        dangerouslySetInnerHTML={{ __html: post.content.html }}
                    />


                    <div className="self-stretch">
                        <span className="text-[#091622] text-sm sm:text-base md:text-lg font-medium leading-[27px] font-inter">
                            {t("author")}{" "}
                        </span>
                        <span className="text-[#cb935d] text-sm sm:text-base md:text-lg font-medium leading-[27px] font-inter">
                            {post.author.name}
                        </span>
                    </div>
                </article>
            </section>
        </>
    );
}