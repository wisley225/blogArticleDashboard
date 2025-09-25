import React from 'react';
import { Calendar, Clock, Eye, EyeOff, MessageCircle, Link } from 'lucide-react';
import { ArticleData } from './BlogEditor';

interface ArticleSettingsProps {
  article: ArticleData;
  onUpdate: (updates: Partial<ArticleData>) => void;
  readingTime: number;
  blockCount: number;
}

const ArticleSettings: React.FC<ArticleSettingsProps> = ({ 
  article, 
  onUpdate, 
  readingTime, 
  blockCount 
}) => {
  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
    onUpdate({ tags });
  };

  const generateSlug = () => {
    const slug = article.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    onUpdate({ slug });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Paramètres de l'article</h3>
      
      <div className="space-y-4">
        {/* Slug */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Link className="h-4 w-4 inline mr-1" />
            URL de l'article
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={article.slug || ''}
              onChange={(e) => onUpdate({ slug: e.target.value })}
              placeholder="url-de-larticle"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            <button
              onClick={generateSlug}
              className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
            >
              Auto
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {window.location.origin}/{article.slug || 'article'}
          </p>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Catégorie
          </label>
          <select
            value={article.category}
            onChange={(e) => onUpdate({ category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionner une catégorie</option>
            <option value="Technologie">Technologie</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Business">Business</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Tutoriel">Tutoriel</option>
            <option value="News">Actualités</option>
            <option value="Opinion">Opinion</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags (séparés par des virgules)
          </label>
          <input
            type="text"
            value={article.tags.join(', ')}
            onChange={handleTagsChange}
            placeholder="react, javascript, web"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Author */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Auteur
          </label>
          <input
            type="text"
            value={article.author}
            onChange={(e) => onUpdate({ author: e.target.value })}
            placeholder="Votre nom"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Publish Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="h-4 w-4 inline mr-1" />
            Date de publication
          </label>
          <input
            type="date"
            value={article.publishDate}
            onChange={(e) => onUpdate({ publishDate: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Visibility */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Eye className="h-4 w-4 inline mr-1" />
            Visibilité
          </label>
          <select
            value={article.visibility}
            onChange={(e) => onUpdate({ visibility: e.target.value as 'public' | 'private' | 'password' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="public">Public</option>
            <option value="private">Privé</option>
            <option value="password">Protégé par mot de passe</option>
          </select>
          {article.visibility === 'password' && (
            <input
              type="password"
              placeholder="Mot de passe"
              value={article.password || ''}
              onChange={(e) => onUpdate({ password: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-2"
            />
          )}
        </div>

        {/* Comments */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={article.allowComments}
              onChange={(e) => onUpdate({ allowComments: e.target.checked })}
              className="mr-2"
            />
            <MessageCircle className="h-4 w-4 mr-1" />
            Autoriser les commentaires
          </label>
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Résumé
          </label>
          <textarea
            value={article.excerpt}
            onChange={(e) => onUpdate({ excerpt: e.target.value })}
            placeholder="Bref résumé de votre article..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            {article.excerpt?.length || 0}/160 caractères
          </p>
        </div>

        {/* Featured Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image à la une (URL)
          </label>
          <input
            type="url"
            value={article.featuredImage || ''}
            onChange={(e) => onUpdate({ featuredImage: e.target.value })}
            placeholder="https://example.com/image.jpg"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {article.featuredImage && (
            <div className="mt-2">
              <img
                src={article.featuredImage}
                alt="Image à la une"
                className="w-full h-32 object-cover rounded-md"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}
        </div>

        {/* Custom CSS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CSS personnalisé
          </label>
          <textarea
            value={article.customCSS || ''}
            onChange={(e) => onUpdate({ customCSS: e.target.value })}
            placeholder=".custom-style { color: #333; }"
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Statut
          </label>
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="status"
                value="draft"
                checked={article.status === 'draft'}
                onChange={(e) => onUpdate({ status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                className="mr-2"
              />
              Brouillon
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="status"
                value="published"
                checked={article.status === 'published'}
                onChange={(e) => onUpdate({ status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                className="mr-2"
              />
              Publié
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="status"
                value="scheduled"
                checked={article.status === 'scheduled'}
                onChange={(e) => onUpdate({ status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                className="mr-2"
              />
              Programmé
            </label>
          </div>
          {article.status === 'scheduled' && (
            <input
              type="datetime-local"
              value={article.scheduledDate || ''}
              onChange={(e) => onUpdate({ scheduledDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-2"
            />
          )}
        </div>
      </div>

      {/* Article Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
          <Clock className="h-4 w-4 mr-1" />
          Statistiques
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 p-3 rounded">
            <div className="font-medium text-gray-900">{readingTime}</div>
            <div className="text-gray-500">min de lecture</div>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <div className="font-medium text-gray-900">{blockCount}</div>
            <div className="text-gray-500">blocs</div>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <div className="font-medium text-gray-900">{article.title.split(' ').length}</div>
            <div className="text-gray-500">mots titre</div>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <div className="font-medium text-gray-900">{article.tags.length}</div>
            <div className="text-gray-500">tags</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleSettings;