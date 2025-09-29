import {getTranslations} from 'next-intl/server';
import {setRequestLocale} from 'next-intl/server';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function HomePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('HomePage');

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

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {t('aboutProject.title')}
            </h2>
            <div className="text-left space-y-4 text-gray-600">
              <p>
                {t('aboutProject.description')}
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                {t.raw('aboutProject.features').map((feature: string, index: number) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <p>
                {t('aboutProject.conclusion')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
