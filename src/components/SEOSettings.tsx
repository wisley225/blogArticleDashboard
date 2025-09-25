import React from 'react';
import { Search, Globe, Twitter, Facebook, Eye, EyeOff } from 'lucide-react';
import { SEOData, ArticleData } from './BlogEditor';

interface SEOSettingsProps {
  seoData: SEOData;
  onUpdate: (updates: Partial<SEOData>) => void;
  article: ArticleData;
}

const SEOSettings: React.FC<SEOSettingsProps> = ({ seoData, onUpdate, article }) => {
  const generateMetaFromArticle = () => {
    onUpdate({
      metaTitle: article.title,
      metaDescription: article.excerpt,
      metaKeywords: article.tags.join(', ')
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Search className="h-5 w-5 mr-2" />
          SEO & Métadonnées
        </h3>
        <button
          onClick={generateMetaFromArticle}
          className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
        >
          Auto-remplir
        </button>
      </div>
      
      <div className="space-y-4">
        {/* Meta Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Titre SEO
          </label>
          <input
            type="text"
            value={seoData.metaTitle || ''}
            onChange={(e) => onUpdate({ metaTitle: e.target.value })}
            placeholder={article.title || 'Titre pour les moteurs de recherche'}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            maxLength={60}
          />
          <p className="text-xs text-gray-500 mt-1">
            {(seoData.metaTitle || '').length}/60 caractères
          </p>
        </div>

        {/* Meta Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description SEO
          </label>
          <textarea
            value={seoData.metaDescription || ''}
            onChange={(e) => onUpdate({ metaDescription: e.target.value })}
            placeholder={article.excerpt || 'Description pour les moteurs de recherche'}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            maxLength={160}
          />
          <p className="text-xs text-gray-500 mt-1">
            {(seoData.metaDescription || '').length}/160 caractères
          </p>
        </div>

        {/* Meta Keywords */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mots-clés SEO
          </label>
          <input
            type="text"
            value={seoData.metaKeywords || ''}
            onChange={(e) => onUpdate({ metaKeywords: e.target.value })}
            placeholder="mot-clé1, mot-clé2, mot-clé3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Séparez les mots-clés par des virgules
          </p>
        </div>

        {/* Canonical URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Globe className="h-4 w-4 inline mr-1" />
            URL canonique
          </label>
          <input
            type="url"
            value={seoData.canonicalUrl || ''}
            onChange={(e) => onUpdate({ canonicalUrl: e.target.value })}
            placeholder="https://example.com/article"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Open Graph */}
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
            <Facebook className="h-4 w-4 mr-1" />
            Open Graph (Facebook)
          </h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Titre OG
              </label>
              <input
                type="text"
                value={seoData.ogTitle || ''}
                onChange={(e) => onUpdate({ ogTitle: e.target.value })}
                placeholder={seoData.metaTitle || article.title || 'Titre pour Facebook'}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Description OG
              </label>
              <textarea
                value={seoData.ogDescription || ''}
                onChange={(e) => onUpdate({ ogDescription: e.target.value })}
                placeholder={seoData.metaDescription || article.excerpt || 'Description pour Facebook'}
                rows={2}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Image OG
              </label>
              <input
                type="url"
                value={seoData.ogImage || ''}
                onChange={(e) => onUpdate({ ogImage: e.target.value })}
                placeholder={article.featuredImage || 'URL de l\'image pour Facebook'}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Twitter Cards */}
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
            <Twitter className="h-4 w-4 mr-1" />
            Twitter Cards
          </h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Titre Twitter
              </label>
              <input
                type="text"
                value={seoData.twitterTitle || ''}
                onChange={(e) => onUpdate({ twitterTitle: e.target.value })}
                placeholder={seoData.ogTitle || seoData.metaTitle || article.title || 'Titre pour Twitter'}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Description Twitter
              </label>
              <textarea
                value={seoData.twitterDescription || ''}
                onChange={(e) => onUpdate({ twitterDescription: e.target.value })}
                placeholder={seoData.ogDescription || seoData.metaDescription || article.excerpt || 'Description pour Twitter'}
                rows={2}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Image Twitter
              </label>
              <input
                type="url"
                value={seoData.twitterImage || ''}
                onChange={(e) => onUpdate({ twitterImage: e.target.value })}
                placeholder={seoData.ogImage || article.featuredImage || 'URL de l\'image pour Twitter'}
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Robot Settings */}
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
            <Eye className="h-4 w-4 mr-1" />
            Indexation
          </h4>
          
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={seoData.noIndex}
                onChange={(e) => onUpdate({ noIndex: e.target.checked })}
                className="mr-2"
              />
              <EyeOff className="h-4 w-4 mr-1" />
              <span className="text-sm">Ne pas indexer (noindex)</span>
            </label>
            
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={seoData.noFollow}
                onChange={(e) => onUpdate({ noFollow: e.target.checked })}
                className="mr-2"
              />
              <span className="text-sm">Ne pas suivre les liens (nofollow)</span>
            </label>
          </div>
        </div>

        {/* SEO Score */}
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Score SEO</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span>Titre SEO</span>
              <span className={`px-2 py-1 rounded ${
                seoData.metaTitle && seoData.metaTitle.length >= 30 && seoData.metaTitle.length <= 60
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {seoData.metaTitle && seoData.metaTitle.length >= 30 && seoData.metaTitle.length <= 60 ? 'Bon' : 'À améliorer'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>Description SEO</span>
              <span className={`px-2 py-1 rounded ${
                seoData.metaDescription && seoData.metaDescription.length >= 120 && seoData.metaDescription.length <= 160
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {seoData.metaDescription && seoData.metaDescription.length >= 120 && seoData.metaDescription.length <= 160 ? 'Bon' : 'À améliorer'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span>Mots-clés</span>
              <span className={`px-2 py-1 rounded ${
                seoData.metaKeywords && seoData.metaKeywords.split(',').length >= 3
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {seoData.metaKeywords && seoData.metaKeywords.split(',').length >= 3 ? 'Bon' : 'À améliorer'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SEOSettings;