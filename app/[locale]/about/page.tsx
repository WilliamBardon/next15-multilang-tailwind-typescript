import {getTranslations} from 'next-intl/server';
import {setRequestLocale} from 'next-intl/server';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function AboutPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('AboutPage');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            {t('description')}
          </p>
        </div>
      </div>
    </div>
  );
}
