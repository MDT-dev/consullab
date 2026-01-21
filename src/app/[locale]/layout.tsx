import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import Header from "@/components/header";
import { Footer } from "@/components/Footer";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { unstable_setRequestLocale } from "next-intl/server";
import { cn } from "@/lib/utils";
import { Providers } from "@/lib/ApolloWrapper";
import { getServices } from "@/services/services";
import { GenerateMetadata, generateViewport } from "@/lib/metadata"
import { inter, montserrat } from "@/font/fontslocal";


export async function generateStaticParams() {
  return [{ lang: 'pt' }, { lang: 'en' }]
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return GenerateMetadata({
    locale: params.locale,
    path: "/",
  });
}

export const viewport: Viewport = generateViewport();


const locales: string[] = ["en", "pt"];

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  unstable_setRequestLocale(locale);
  const messages = await getMessages();

  if (!locales.includes(locale)) notFound();
  const initialServices = await getServices('pt')

  return (
    <html lang={locale} className={`${montserrat.variable} ${inter.variable}`}>
      <body className={cn('bg-[#f4f4f4] antialiased font-montserrat')}>
        <Providers>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Header initialServices={initialServices} />
            {children}
            {/* <CookieConsent /> */}
            <Footer params={{ locale }} />
          </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}