// app/blog/[slug]/BackToAllNews.tsx
import { Button } from '@/components/ui/button';
import { IoIosArrowBack } from 'react-icons/io';
import { useTypedTranslations } from '@/hooks/useTypedTranslations';

export default function BackToAllNews() {
    const t = useTypedTranslations('DetailsBlog');

    return (
        <section className="containerConssulab flex items-center justify-center mb-[37px] mt-2">
            {/* Botão de voltar para todas as notícias */}
            <Button
                variant={"link"}
                className="rounded-none max-w-[246px] h-10 px-4 py-2 border border-[#091622] justify-center items-center gap-2.5 inline-flex"
            >
                <IoIosArrowBack className="w-6 h-6 relative" />
                <p className="w-auto text-right text-[#091622] text-base font-semibold font-montserrat leading-normal">
                    {t("all_news")}
                </p>
            </Button>
        </section>
    );
}