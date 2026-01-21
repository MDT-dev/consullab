import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { useTranslations } from 'next-intl';

export default function ServiceNotFound() {
    const t = useTranslations('serviceNotFound');

    return (
        <div className=" flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 text-center">
                <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Service not found"
                    width={200}
                    height={200}
                    className="mx-auto"
                />
                <h2 className="mt-6 text-3xl font-extrabold text-gray-900 font-montserrat">
                    {t('title')}
                </h2>
                <p className="mt-2 text-sm text-gray-600 font-inter">
                    {t('description')}
                </p>
                <div className="mt-5">
                    <Link href="/servico">
                        <Button
                            variant="outline"
                            className="mt-3 w-full inline-flex justify-center items-center px-4 py-2 border border-[#091622] shadow-sm text-sm font-medium rounded-none text-[#091622] bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            {t('backToServices')}
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}