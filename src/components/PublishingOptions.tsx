import React from 'react';
import { Calendar, Clock, Users, Share2, Globe, Lock, Key } from 'lucide-react';
import { ArticleData } from './BlogEditor';

interface PublishingOptionsProps {
  article: ArticleData;
  onUpdate: (updates: Partial<ArticleData>) => void;
}

const PublishingOptions: React.FC<PublishingOptionsProps> = ({ article, onUpdate }) => {
  const handleSchedulePublish = () => {
    const scheduledDate = prompt('Date et heure de publication (YYYY-MM-DD HH:MM):');
    if (scheduledDate) {
      onUpdate({ 
        status: 'scheduled',
        scheduledDate: scheduledDate
      });
    }
  };

  const handleShare = (platform: string) => {
    const url = `${window.location.origin}/${article.slug || 'article'}`;
    const title = article.title || 'Mon article';
    const description = article.excerpt || '';

    let shareUrl = '';
    
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'reddit':
        shareUrl = `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Share2 className="h-5 w-5 mr-2" />
        Publication & Partage
      </h3>
      
      <div className="space-y-6">
        {/* Publishing Status */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Statut de publication</h4>
          <div className="space-y-2">
            <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="radio"
                name="publishStatus"
                value="draft"
                checked={article.status === 'draft'}
                onChange={(e) => onUpdate({ status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                className="mr-3"
              />
              <div className="flex-1">
                <div className="font-medium text-sm">Brouillon</div>
                <div className="text-xs text-gray-500">Visible uniquement par vous</div>
              </div>
            </label>
            
            <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="radio"
                name="publishStatus"
                value="published"
                checked={article.status === 'published'}
                onChange={(e) => onUpdate({ status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                className="mr-3"
              />
              <div className="flex-1">
                <div className="font-medium text-sm">Publié</div>
                <div className="text-xs text-gray-500">Visible par tous immédiatement</div>
              </div>
            </label>
            
            <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="radio"
                name="publishStatus"
                value="scheduled"
                checked={article.status === 'scheduled'}
                onChange={(e) => onUpdate({ status: e.target.value as 'draft' | 'published' | 'scheduled' })}
                className="mr-3"
              />
              <div className="flex-1">
                <div className="font-medium text-sm">Programmé</div>
                <div className="text-xs text-gray-500">Publication automatique à une date donnée</div>
              </div>
            </label>
          </div>
          
          {article.status === 'scheduled' && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="h-4 w-4 inline mr-1" />
                Date et heure de publication
              </label>
              <input
                type="datetime-local"
                value={article.scheduledDate || ''}
                onChange={(e) => onUpdate({ scheduledDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}
        </div>

        {/* Visibility Settings */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Visibilité
          </h4>
          <div className="space-y-2">
            <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                value="public"
                checked={article.visibility === 'public'}
                onChange={(e) => onUpdate({ visibility: e.target.value as 'public' | 'private' | 'password' })}
                className="mr-3"
              />
              <Globe className="h-4 w-4 mr-2 text-green-600" />
              <div className="flex-1">
                <div className="font-medium text-sm">Public</div>
                <div className="text-xs text-gray-500">Visible par tous sur internet</div>
              </div>
            </label>
            
            <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                value="private"
                checked={article.visibility === 'private'}
                onChange={(e) => onUpdate({ visibility: e.target.value as 'public' | 'private' | 'password' })}
                className="mr-3"
              />
              <Lock className="h-4 w-4 mr-2 text-red-600" />
              <div className="flex-1">
                <div className="font-medium text-sm">Privé</div>
                <div className="text-xs text-gray-500">Visible uniquement par vous</div>
              </div>
            </label>
            
            <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                value="password"
                checked={article.visibility === 'password'}
                onChange={(e) => onUpdate({ visibility: e.target.value as 'public' | 'private' | 'password' })}
                className="mr-3"
              />
              <Key className="h-4 w-4 mr-2 text-yellow-600" />
              <div className="flex-1">
                <div className="font-medium text-sm">Protégé</div>
                <div className="text-xs text-gray-500">Accessible avec un mot de passe</div>
              </div>
            </label>
          </div>
          
          {article.visibility === 'password' && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={article.password || ''}
                onChange={(e) => onUpdate({ password: e.target.value })}
                placeholder="Entrez un mot de passe"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}
        </div>

        {/* Comments Settings */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Commentaires</h4>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={article.allowComments}
              onChange={(e) => onUpdate({ allowComments: e.target.checked })}
              className="mr-2"
            />
            <span className="text-sm">Autoriser les commentaires sur cet article</span>
          </label>
        </div>

        {/* Social Sharing */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Partage social</h4>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleShare('twitter')}
              className="flex items-center justify-center px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
            >
              Twitter
            </button>
            <button
              onClick={() => handleShare('facebook')}
              className="flex items-center justify-center px-3 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition-colors text-sm"
            >
              Facebook
            </button>
            <button
              onClick={() => handleShare('linkedin')}
              className="flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
            >
              LinkedIn
            </button>
            <button
              onClick={() => handleShare('reddit')}
              className="flex items-center justify-center px-3 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors text-sm"
            >
              Reddit
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Actions rapides</h4>
          <div className="space-y-2">
            <button
              onClick={() => {
                const url = `${window.location.origin}/${article.slug || 'article'}`;
                navigator.clipboard.writeText(url);
                alert('Lien copié dans le presse-papiers !');
              }}
              className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-sm"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Copier le lien
            </button>
            
            <button
              onClick={() => {
                const preview = window.open('', '_blank');
                if (preview) {
                  preview.document.write(`
                    <html>
                      <head><title>Aperçu - ${article.title}</title></head>
                      <body style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
                        <h1>${article.title || 'Titre de l\'article'}</h1>
                        <p><em>Par ${article.author || 'Auteur'} - ${article.publishDate}</em></p>
                        ${article.excerpt ? `<p><strong>${article.excerpt}</strong></p>` : ''}
                        <hr>
                        <p>Contenu de l'article...</p>
                      </body>
                    </html>
                  `);
                }
              }}
              className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-sm"
            >
              <Globe className="h-4 w-4 mr-2" />
              Aperçu externe
            </button>
          </div>
        </div>

        {/* Publication Info */}
        {article.status === 'published' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-green-800 mb-2">Article publié</h4>
            <div className="text-xs text-green-700 space-y-1">
              <p>Publié le: {new Date(article.publishDate).toLocaleDateString('fr-FR')}</p>
              <p>URL: /{article.slug || 'article'}</p>
              <p>Visibilité: {article.visibility === 'public' ? 'Public' : article.visibility === 'private' ? 'Privé' : 'Protégé'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublishingOptions;