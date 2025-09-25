import React from 'react';
import { BlockData, ArticleData, SEOData } from './BlogEditor';
import { Info, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

interface ArticlePreviewProps {
  article: ArticleData;
  blocks: BlockData[];
  seoData: SEOData;
}

const ArticlePreview: React.FC<ArticlePreviewProps> = ({ article, blocks, seoData }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderBlock = (block: BlockData) => {
    switch (block.type) {
      case 'title':
        const HeadingTag = `h${block.level || 2}` as keyof JSX.IntrinsicElements;
        return (
          <HeadingTag
            key={block.id}
            className={`font-bold text-gray-900 mb-4 ${
              block.level === 1 ? 'text-3xl' :
              block.level === 2 ? 'text-2xl' : 'text-xl'
            }`}
          >
            {block.content || 'Titre vide'}
          </HeadingTag>
        );

      case 'paragraph':
        return (
          <p key={block.id} className="text-gray-700 leading-relaxed mb-6">
            {block.content || 'Paragraphe vide'}
          </p>
        );

      case 'image':
        if (!block.imageUrl) return null;
        return (
          <div key={block.id} className="mb-6">
            <img
              src={block.imageUrl}
              alt={block.imageAlt || 'Image'}
              className="w-full h-auto rounded-lg shadow-sm"
            />
            {block.imageAlt && (
              <p className="text-sm text-gray-500 mt-2 text-center italic">
                {block.imageAlt}
              </p>
            )}
          </div>
        );

      case 'quote':
        return (
          <blockquote key={block.id} className="border-l-4 border-blue-500 pl-6 py-4 mb-6 bg-blue-50 rounded-r-lg">
            <p className="text-gray-700 italic text-lg">
              {block.content || 'Citation vide'}
            </p>
          </blockquote>
        );

      case 'list':
        const items = block.content.split('\n').filter(item => item.trim());
        return (
          <ul key={block.id} className="space-y-2 mb-6 pl-6">
            {items.map((item, index) => (
              <li key={index} className="text-gray-700 leading-relaxed list-disc">
                {item.replace(/^[•\-\*]\s*/, '')}
              </li>
            ))}
          </ul>
        );

      case 'code':
        return (
          <div key={block.id} className="mb-6">
            <div className="bg-gray-900 rounded-lg overflow-hidden">
              <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300">
                {block.language || 'code'}
              </div>
              <pre className="p-4 text-green-400 text-sm overflow-x-auto">
                <code>{block.content || 'Code vide'}</code>
              </pre>
            </div>
          </div>
        );

      case 'video':
        if (!block.videoUrl) return null;
        return (
          <div key={block.id} className="mb-6">
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-white text-2xl">▶</span>
                </div>
                <p className="text-gray-600">Vidéo: {block.videoUrl}</p>
              </div>
            </div>
            {block.content && (
              <p className="text-sm text-gray-600 mt-2 text-center">
                {block.content}
              </p>
            )}
          </div>
        );

      case 'divider':
        return (
          <div key={block.id} className="my-8">
            <hr className="border-gray-300" />
          </div>
        );

      case 'table':
        if (!block.tableData || block.tableData.length === 0) return null;
        return (
          <div key={block.id} className="mb-6 overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <tbody>
                {block.tableData.map((row, rowIndex) => (
                  <tr key={rowIndex} className={rowIndex === 0 ? 'bg-gray-50' : ''}>
                    {row.map((cell, colIndex) => (
                      <td key={colIndex} className="border border-gray-300 px-4 py-2">
                        {cell || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'callout':
        const calloutIcons = {
          info: Info,
          warning: AlertTriangle,
          success: CheckCircle,
          error: AlertCircle
        };
        const CalloutIcon = calloutIcons[block.calloutType || 'info'];
        
        return (
          <div key={block.id} className={`mb-6 p-4 rounded-lg border-l-4 ${
            block.calloutType === 'warning' ? 'bg-yellow-50 border-yellow-400' :
            block.calloutType === 'success' ? 'bg-green-50 border-green-400' :
            block.calloutType === 'error' ? 'bg-red-50 border-red-400' :
            'bg-blue-50 border-blue-400'
          }`}>
            <div className="flex items-start">
              <CalloutIcon className={`h-5 w-5 mr-3 mt-0.5 ${
                block.calloutType === 'warning' ? 'text-yellow-600' :
                block.calloutType === 'success' ? 'text-green-600' :
                block.calloutType === 'error' ? 'text-red-600' :
                'text-blue-600'
              }`} />
              <p className="text-gray-700 leading-relaxed">
                {block.content || 'Contenu de l\'encadré'}
              </p>
            </div>
          </div>
        );

      case 'gallery':
        if (!block.galleryImages || block.galleryImages.length === 0) return null;
        return (
          <div key={block.id} className="mb-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {block.galleryImages.map((image, index) => (
                <div key={index} className="aspect-square">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover rounded-lg shadow-sm"
                  />
                  {image.caption && (
                    <p className="text-sm text-gray-600 mt-1 text-center">
                      {image.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'embed':
        return (
          <div key={block.id} className="mb-6">
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <p className="text-gray-600 mb-2">Contenu intégré</p>
              {block.content && (
                <p className="text-sm text-gray-500">{block.content}</p>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* SEO Preview */}
      {(seoData.metaTitle || seoData.metaDescription) && (
        <div className="bg-blue-50 border-b border-blue-200 p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Aperçu SEO</h4>
          <div className="bg-white p-3 rounded border">
            <h5 className="text-blue-600 text-lg font-medium hover:underline cursor-pointer">
              {seoData.metaTitle || article.title || 'Titre de l\'article'}
            </h5>
            <p className="text-green-700 text-sm">
              {window.location.origin}/{article.slug || 'article'}
            </p>
            <p className="text-gray-600 text-sm mt-1">
              {seoData.metaDescription || article.excerpt || 'Description de l\'article...'}
            </p>
          </div>
        </div>
      )}

      <div className="p-8">
        {/* Article Header */}
        <header className="mb-8 pb-8 border-b border-gray-200">
          {article.featuredImage && (
            <div className="mb-6">
              <img
                src={article.featuredImage}
                alt="Image à la une"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          )}
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {article.title || 'Titre de l\'article'}
          </h1>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            {article.author && (
              <span>Par {article.author}</span>
            )}
            {article.publishDate && (
              <span>•</span>
            )}
            {article.publishDate && (
              <time dateTime={article.publishDate}>
                {formatDate(article.publishDate)}
              </time>
            )}
            {article.readingTime && (
              <>
                <span>•</span>
                <span>{article.readingTime} min de lecture</span>
              </>
            )}
            {article.category && (
              <>
                <span>•</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                  {article.category}
                </span>
              </>
            )}
          </div>

          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {article.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {article.excerpt && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700 italic">
                {article.excerpt}
              </p>
            </div>
          )}
        </header>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none">
          {blocks.length === 0 ? (
            <p className="text-gray-500 italic">Aucun contenu ajouté pour le moment.</p>
          ) : (
            blocks.map(renderBlock)
          )}
        </article>
      </div>
    </div>
  );
};

export default ArticlePreview;