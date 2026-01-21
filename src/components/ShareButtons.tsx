// app/blog/[slug]/ShareButtons.tsx
'use client';

import { useState, useEffect } from 'react';
import { useTypedTranslations } from '@/hooks/useTypedTranslations';
import { Separator } from '@/components/Separator';
import {
    EmailShareButton,
    LinkedinShareButton,
    TwitterShareButton,
    FacebookShareButton,
} from 'next-share';
import { CopyToClipboard } from 'react-copy-to-clipboard';

export default function ShareButtons() {
    const [fullUrl, setFullUrl] = useState('');
    const [copied, setCopied] = useState(false);
    const t = useTypedTranslations('DetailsBlog');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setFullUrl(window.location.href);
        }
    }, []);

    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => {
                setCopied(false);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [copied]);

    return (
        <section className="containerblog mt-10 h-auto flex-col gap-8 inline-flex">
            {/* Conteúdo dos botões de compartilhamento */}
            <div className="self-stretch h-[57px] flex-col justify-start items-start gap-8 flex">
                <Separator className="w-full h-[0px] border border-[#e0dfe6]" />
                <p className="self-stretch text-[#cb935d] text-sm md:text-base lg:text-lg font-bold leading-[25.20px] font-montserrat">
                    {t("share_article")}
                </p>
            </div>
            <nav className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
                <LinkedinShareButton url={fullUrl}>
                    <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                        LinkedIn
                    </div>
                </LinkedinShareButton>
                <FacebookShareButton type="button" url={fullUrl}>
                    <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter  text-lg font-normal leading-[27px]">
                        Facebook
                    </div>
                </FacebookShareButton>
                <TwitterShareButton url={fullUrl} type="button">
                    <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                        X
                    </div>
                </TwitterShareButton>

                <EmailShareButton url={fullUrl} type="button">
                    <div className="text-[#091622] bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px] font-inter text-lg font-normal leading-[27px]">
                        Email
                    </div>
                </EmailShareButton>
                <CopyToClipboard text={fullUrl} onCopy={() => setCopied(true)}>
                    <div className="text-[#091622] cursor-pointer bg-transparent rounded-none border-r border-[#e0dfe6] w-full h-[59px]  text-lg font-normal leading-[27px]">
                        {copied ? t("copied") : t("copy_link")}
                    </div>
                </CopyToClipboard>
            </nav>
            <Separator className="w-full self-stretch h-[0px] border border-[#e0dfe6]" />
        </section>
    );
}