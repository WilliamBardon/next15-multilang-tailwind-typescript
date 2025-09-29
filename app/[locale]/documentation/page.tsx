import {getTranslations} from 'next-intl/server';
import {setRequestLocale} from 'next-intl/server';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function DocumentationPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('DocumentationPage');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600">
            {t('description')}
          </p>
        </div>

        <div className="space-y-12">
          {/* Overview Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.overview.title')}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t('sections.overview.content')}
            </p>
          </section>

          {/* Features Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.features.title')}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.raw('sections.features.list').map((feature: string, index: number) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-green-500 text-xl">✅</span>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Installation Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.installation.title')}
            </h2>
            <ol className="space-y-3">
              {t.raw('sections.installation.steps').map((step: string, index: number) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-gray-600">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Project Structure Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.projectStructure.title')}
            </h2>
            <p className="text-gray-600 mb-6">
              {t('sections.projectStructure.description')}
            </p>
            <div className="bg-gray-100 rounded-lg p-6">
              <ul className="space-y-2">
                {t.raw('sections.projectStructure.structure').map((item: string, index: number) => (
                  <li key={index} className="text-gray-700 font-mono text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Configuration Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.configuration.title')}
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {t('sections.configuration.routing.title')}
                </h3>
                <p className="text-gray-600">
                  {t('sections.configuration.routing.description')}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {t('sections.configuration.translations.title')}
                </h3>
                <p className="text-gray-600">
                  {t('sections.configuration.translations.description')}
                </p>
              </div>
            </div>
          </section>

          {/* Usage Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.usage.title')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">
                  {t('sections.usage.serverComponents.title')}
                </h3>
                <p className="text-blue-700">
                  {t('sections.usage.serverComponents.description')}
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-2">
                  {t('sections.usage.clientComponents.title')}
                </h3>
                <p className="text-green-700">
                  {t('sections.usage.clientComponents.description')}
                </p>
              </div>
            </div>
          </section>

          {/* Deployment Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.deployment.title')}
            </h2>
            <p className="text-gray-600 mb-6">
              {t('sections.deployment.description')}
            </p>
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="text-gray-500">$</span>
                  <code className="text-gray-700 font-mono">{t('sections.deployment.build')}</code>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-500">$</span>
                  <code className="text-gray-700 font-mono">{t('sections.deployment.start')}</code>
                </div>
              </div>
            </div>
          </section>

          {/* Contributing Section */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              {t('sections.contributing.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('sections.contributing.description')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

