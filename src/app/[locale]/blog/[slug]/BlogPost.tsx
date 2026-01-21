'use client'

import React, { lazy, useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { IoIosArrowBack, } from 'react-icons/io'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { EmailShareButton, LinkedinShareButton, TwitterShareButton, FacebookShareButton } from 'next-share'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import type { IBlogPost } from '@/types/BlogPost'
const RelatedPosts = React.lazy(() => import('@/components/ReletedPost'));




interface Props {
    post: IBlogPost
    locale: "en" | "pt"
}

export default function BlogPost({ post, locale }: Props) {
    const [fullUrl, setFullUrl] = useState('')
    const [copied, setCopied] = useState(false)
    const t = useTranslations('DetailsBlog')

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setFullUrl(window.location.href)
        }
    }, [])

    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => {
                setCopied(false)
            }, 2000)
            return () => clearTimeout(timer)
        }
    }, [copied])

    return (
        <main className="flex flex-col">
            <section className="containerConssulab flex flex-col justify-center items-center w-full  lg:h-auto top-margin">
                <div className="flex w-full lg:max-w-[800px] h-auto flex-col justify-center items-center gap-8">
                    <div className="justify-start items-center gap-2.5 inline-flex">
                        <Link
                            href="/blog"
                            locale={locale}
                            className="flex gap-2 items-center text-[#091622] text-base font-semibold leading-normal font-montserrat"
                        >
                            <IoIosArrowBack />
                            {t('button_text')}
                        </Link>
                    </div>
                    <div className="self-stretch flex-col justify-start items-center gap-4 flex">
                        <h1 className="self-stretch text-center text-[#091622] text-[28px] lg:text-5xl font-bold leading-[39.20px] lg:leading-[67.20px] font-montserrat">
                            {post.title}
                        </h1>
                        <p className="self-stretch text-center italic text-[#cb935d] text-xl font-normal leading-7 font-inter">
                            {new Date(post.createdAt).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                </div>
            </section>

            <figure className="containerConssulab flex flex-col justify-center items-end h-[200px] sm:h-[635px]  md:h-[680px]">
                <Image
                    className="bg-cover bg-center w-full h-full"
                    alt={post.title}
                    src={post.coverImage.url}
                    objectFit="cover"
                    width={800}
                    height={200}
                />
            </figure>

            <section className="containerblog flex-col justify-start items-start gap-6 inline-flex mt-10">
                <h2 className="text-[#cb935d] text-xl leading-7 lg:text-5xl font-bold font-montserrat lg:leading-[67.20px]">
                    {post.subtitle}
                </h2>
                <article className="self-stretch flex-col justify-start items-start gap-4 flex">
                    <div
                        className="self-stretch text-[#091622] text-sm sm:text-base md:text-lg font-normal leading-[27px] font-inter space-y-6"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
                        dangerouslySetInnerHTML={{ __html: post.content.html }}
                    />
                    <div className="self-stretch">
                        <span className="text-[#091622] text-sm sm:text-base md:text-lg font-medium leading-[27px] font-inter">
                            {t('author')}{' '}
                        </span>
                        <span className="text-[#cb935d] text-sm sm:text-base md:text-lg font-medium leading-[27px] font-inter">
                            {post.author.name}
                        </span>
                    </div>
                </article>
            </section>

            {/* Share section */}
            <section className="containerblog mt-10 h-auto flex-col gap-8 inline-flex">
                <div className="self-stretch h-[57px] flex-col justify-start items-start gap-8 flex">
                    <Separator className="w-full h-[0px] border border-[#e0dfe6]" />
                    <p className="self-stretch text-[#cb935d] text-sm md:text-base lg:text-lg font-bold leading-[25.20px] font-montserrat">
                        {t('share_article')}
                    </p>
                </div>
                <nav className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
                    <LinkedinShareButton url={fullUrl}>
                        <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                            LinkedIn
                        </div>
                    </LinkedinShareButton>
                    <FacebookShareButton url={fullUrl}>
                        <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                            Facebook
                        </div>
                    </FacebookShareButton>
                    <TwitterShareButton url={fullUrl}>
                        <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                            X
                        </div>
                    </TwitterShareButton>
                    <EmailShareButton url={fullUrl}>
                        <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                            Email
                        </div>
                    </EmailShareButton>
                    <CopyToClipboard text={fullUrl} onCopy={() => setCopied(true)}>
                        <div className="text-[#091622] cursor-pointer bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] text-lg font-normal leading-[27px] text-center">
                            {copied ? t('copied') : t('copy_link')}
                        </div>
                    </CopyToClipboard>
                </nav>
                <Separator className="w-full self-stretch h-[0px] border border-[#e0dfe6]" />
            </section>

            {/* Related articles section */}
            <RelatedPosts currentSlug={post.slug} locale={locale} />

            <section className="containerConssulab flex items-center justify-center mb-[37px] mt-2">
                <Link href="/blog" locale={locale} className="group max-w-[246px] text-right text-[#091622] text-base font-semibold font-montserrat leading-normal justify-center items-center gap-2.5 inline-flex">
                    <Button
                        variant="link"
                        size={"lg"}
                        className=" rounded-none border border-[#091622] "
                    >
                        <IoIosArrowBack className="w-6 h-6 relative group-hover:-translate-x-2 transition-all duration-500" />
                        {t('all_news')}
                    </Button>
                </Link>
            </section>
        </main>
    )
}