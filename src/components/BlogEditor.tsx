import React, { useState } from 'react';
import { Plus, Eye, Save, Send, Settings, Image, Type, Quote, List, Code, Video, Calendar, Hash, SeparatorVertical as Separator, Table, FileText, Download, Upload, Share2, Clock, Users, BarChart3 } from 'lucide-react';
import ContentBlock from './ContentBlock';
import ArticlePreview from './ArticlePreview';
import ArticleSettings from './ArticleSettings';
import SEOSettings from './SEOSettings';
import PublishingOptions from './PublishingOptions';

export interface BlockData {
  id: string;
  type: 'title' | 'paragraph' | 'image' | 'quote' | 'list' | 'code' | 'video' | 'divider' | 'table' | 'callout' | 'gallery' | 'embed';
  content: string;
  level?: number; // for titles (h1, h2, h3)
  imageUrl?: string;
  imageAlt?: string;
  language?: string; // for code blocks
  videoUrl?: string;
  embedCode?: string;
  calloutType?: 'info' | 'warning' | 'success' | 'error';
  tableData?: string[][];
  galleryImages?: { url: string; alt: string; caption?: string }[];
}

export interface ArticleData {
  title: string;
  category: string;
  tags: string[];
  excerpt: string;
  author: string;
  publishDate: string;
  status: 'draft' | 'published';
  featuredImage?: string;
  slug?: string;
  metaDescription?: string;
  metaKeywords?: string;
  readingTime?: number;
  scheduledDate?: string;
  visibility: 'public' | 'private' | 'password';
  password?: string;
  allowComments: boolean;
  canonicalUrl?: string;
  customCSS?: string;
}

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  canonicalUrl?: string;
  noIndex: boolean;
  noFollow: boolean;
}

const BlogEditor: React.FC = () => {
  const [blocks, setBlocks] = useState<BlockData[]>([]);
  const [activeView, setActiveView] = useState<'edit' | 'preview'>('edit');
  const [activeTab, setActiveTab] = useState<'settings' | 'seo' | 'publishing'>('settings');
  const [showSidebar, setShowSidebar] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [article, setArticle] = useState<ArticleData>({
    title: '',
    category: '',
    tags: [],
    excerpt: '',
    author: '',
    publishDate: new Date().toISOString().split('T')[0],
    status: 'draft',
    visibility: 'public',
    allowComments: true
  });
  const [seoData, setSeoData] = useState<SEOData>({
    noIndex: false,
    noFollow: false
  });

  const addBlock = (type: BlockData['type']) => {
    const newBlock: BlockData = {
      id: Date.now().toString(),
      type,
      content: '',
      level: type === 'title' ? 2 : undefined,
      language: type === 'code' ? 'javascript' : undefined,
      calloutType: type === 'callout' ? 'info' : undefined,
      tableData: type === 'table' ? [['', ''], ['', '']] : undefined,
      galleryImages: type === 'gallery' ? [] : undefined
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, updates: Partial<BlockData>) => {
    setBlocks(blocks.map(block => 
      block.id === id ? { ...block, ...updates } : block
    ));
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(block => block.id !== id));
  };

  const moveBlock = (id: string, direction: 'up' | 'down') => {
    const index = blocks.findIndex(block => block.id === id);
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < blocks.length - 1)
    ) {
      const newBlocks = [...blocks];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
      setBlocks(newBlocks);
    }
  };

  const handleSave = () => {
    setLastSaved(new Date());
    console.log('Article saved as draft:', { article, blocks });
    alert('Article sauvegardé en brouillon !');
  };

  const handleAutoSave = () => {
    if (autoSave) {
      setLastSaved(new Date());
      console.log('Auto-saved:', { article, blocks });
    }
  };

  const handleExport = (format: 'json' | 'markdown' | 'html') => {
    let content = '';
    const filename = `${article.title || 'article'}.${format}`;
    
    if (format === 'json') {
      content = JSON.stringify({ article, blocks, seoData }, null, 2);
    } else if (format === 'markdown') {
      content = `# ${article.title}\n\n`;
      blocks.forEach(block => {
        switch (block.type) {
          case 'title':
            content += `${'#'.repeat(block.level || 2)} ${block.content}\n\n`;
            break;
          case 'paragraph':
            content += `${block.content}\n\n`;
            break;
          case 'quote':
            content += `> ${block.content}\n\n`;
            break;
          case 'code':
            content += `\`\`\`${block.language}\n${block.content}\n\`\`\`\n\n`;
            break;
        }
      });
    }
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.article) setArticle(data.article);
          if (data.blocks) setBlocks(data.blocks);
          if (data.seoData) setSeoData(data.seoData);
          alert('Article importé avec succès !');
        } catch (error) {
          alert('Erreur lors de l\'importation du fichier.');
        }
      };
      reader.readAsText(file);
    }
  };

  const calculateReadingTime = () => {
    const wordsPerMinute = 200;
    const totalWords = blocks.reduce((count, block) => {
      return count + (block.content?.split(' ').length || 0);
    }, 0);
    return Math.ceil(totalWords / wordsPerMinute);
  };

  const duplicateBlock = (id: string) => {
    const blockToDuplicate = blocks.find(block => block.id === id);
    if (blockToDuplicate) {
      const duplicatedBlock = {
        ...blockToDuplicate,
        id: Date.now().toString()
      };
      const index = blocks.findIndex(block => block.id === id);
      const newBlocks = [...blocks];
      newBlocks.splice(index + 1, 0, duplicatedBlock);
      setBlocks(newBlocks);
    }
  };

  const handlePublish = () => {
    if (!article.title || blocks.length === 0) {
      alert('Veuillez ajouter un titre et du contenu avant de publier.');
      return;
    }
    const readingTime = calculateReadingTime();
    console.log('Article published:', { 
      ...article, 
      status: 'published', 
      readingTime,
      blocks, 
      seoData 
    });
    setArticle(prev => ({ ...prev, status: 'published', readingTime }));
    alert('Article publié avec succès !');
  };

  // Auto-save effect
  React.useEffect(() => {
    if (autoSave) {
      const timer = setTimeout(handleAutoSave, 30000); // Auto-save every 30 seconds
      return () => clearTimeout(timer);
    }
  }, [article, blocks, autoSave]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">Éditeur d'Articles</h1>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                article.status === 'published'
                  ? 'bg-green-100 text-green-800' 
                  : article.status === 'scheduled'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {article.status === 'published' ? 'Publié' : 
                 article.status === 'scheduled' ? 'Programmé' : 'Brouillon'}
              </span>
              {lastSaved && (
                <span className="text-xs text-gray-500 flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  Sauvegardé à {lastSaved.toLocaleTimeString()}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1 mr-4">
                <label className="flex items-center text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={autoSave}
                    onChange={(e) => setAutoSave(e.target.checked)}
                    className="mr-1"
                  />
                  Auto-save
                </label>
              </div>
              
              <div className="flex items-center space-x-1 border-r pr-2">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                  id="import-file"
                />
                <label
                  htmlFor="import-file"
                  className="inline-flex items-center px-2 py-1 text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded cursor-pointer transition-colors"
                >
                  <Upload className="h-3 w-3 mr-1" />
                  Importer
                </label>
                
                <div className="relative group">
                  <button className="inline-flex items-center px-2 py-1 text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded transition-colors">
                    <Download className="h-3 w-3 mr-1" />
                    Exporter
                  </button>
                  <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <button
                      onClick={() => handleExport('json')}
                      className="block w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                    >
                      JSON
                    </button>
                    <button
                      onClick={() => handleExport('markdown')}
                      className="block w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Markdown
                    </button>
                    <button
                      onClick={() => handleExport('html')}
                      className="block w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                    >
                      HTML
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveView(activeView === 'edit' ? 'preview' : 'edit')}
                className="inline-flex items-center px-2 py-1 border border-gray-300 rounded text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <Eye className="h-3 w-3 mr-1" />
                {activeView === 'edit' ? 'Aperçu' : 'Édition'}
              </button>
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="inline-flex items-center px-2 py-1 border border-gray-300 rounded text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <Settings className="h-3 w-3 mr-1" />
                {showSidebar ? 'Masquer' : 'Afficher'}
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center px-2 py-1 border border-gray-300 rounded text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <Save className="h-3 w-3 mr-1" />
                Sauvegarder
              </button>
              <button
                onClick={handlePublish}
                className="inline-flex items-center px-3 py-1 border border-transparent rounded text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                <Send className="h-3 w-3 mr-1" />
                Publier
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`grid grid-cols-1 ${showSidebar ? 'lg:grid-cols-4' : ''} gap-8`}>
          {/* Main Content */}
          <div className={showSidebar ? 'lg:col-span-3' : ''}>
            {activeView === 'edit' ? (
              <div className="space-y-6">
                {/* Article Title */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <input
                    type="text"
                    placeholder="Titre de votre article..."
                    value={article.title}
                    onChange={(e) => setArticle(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full text-3xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none resize-none"
                  />
                </div>

                {/* Content Blocks */}
                <div className="space-y-4">
                  {blocks.map((block, index) => (
                    <ContentBlock
                      key={block.id}
                      block={block}
                      onUpdate={(updates) => updateBlock(block.id, updates)}
                      onDelete={() => deleteBlock(block.id)}
                      onMove={(direction) => moveBlock(block.id, direction)}
                      onDuplicate={() => duplicateBlock(block.id)}
                      canMoveUp={index > 0}
                      canMoveDown={index < blocks.length - 1}
                    />
                  ))}
                </div>

                {/* Add Block Buttons */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <p className="text-sm font-medium text-gray-700 mb-4">Ajouter un bloc :</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                    <button
                      onClick={() => addBlock('title')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Type className="h-4 w-4 mr-1" />
                      Titre
                    </button>
                    <button
                      onClick={() => addBlock('paragraph')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      Paragraphe
                    </button>
                    <button
                      onClick={() => addBlock('image')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Image className="h-4 w-4 mr-1" />
                      Image
                    </button>
                    <button
                      onClick={() => addBlock('quote')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Quote className="h-4 w-4 mr-1" />
                      Citation
                    </button>
                    <button
                      onClick={() => addBlock('list')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <List className="h-4 w-4 mr-1" />
                      Liste
                    </button>
                    <button
                      onClick={() => addBlock('code')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Code className="h-4 w-4 mr-1" />
                      Code
                    </button>
                    <button
                      onClick={() => addBlock('video')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Video className="h-4 w-4 mr-1" />
                      Vidéo
                    </button>
                    <button
                      onClick={() => addBlock('divider')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Separator className="h-4 w-4 mr-1" />
                      Séparateur
                    </button>
                    <button
                      onClick={() => addBlock('table')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Table className="h-4 w-4 mr-1" />
                      Tableau
                    </button>
                    <button
                      onClick={() => addBlock('callout')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Hash className="h-4 w-4 mr-1" />
                      Encadré
                    </button>
                    <button
                      onClick={() => addBlock('gallery')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Image className="h-4 w-4 mr-1" />
                      Galerie
                    </button>
                    <button
                      onClick={() => addBlock('embed')}
                      className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                    >
                      <Code className="h-4 w-4 mr-1" />
                      Embed
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <ArticlePreview article={article} blocks={blocks} seoData={seoData} />
            )}
          </div>

          {/* Sidebar */}
          {showSidebar && (
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* Tab Navigation */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setActiveTab('settings')}
                      className={`px-3 py-2 text-xs font-medium rounded transition-colors ${
                        activeTab === 'settings'
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Settings className="h-4 w-4 mr-1 inline" />
                      Paramètres
                    </button>
                    <button
                      onClick={() => setActiveTab('seo')}
                      className={`px-3 py-2 text-xs font-medium rounded transition-colors ${
                        activeTab === 'seo'
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <BarChart3 className="h-4 w-4 mr-1 inline" />
                      SEO
                    </button>
                    <button
                      onClick={() => setActiveTab('publishing')}
                      className={`px-3 py-2 text-xs font-medium rounded transition-colors ${
                        activeTab === 'publishing'
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Send className="h-4 w-4 mr-1 inline" />
                      Publication
                    </button>
                  </div>
                </div>

                {/* Tab Content */}
                {activeTab === 'settings' && (
                  <ArticleSettings
                    article={article}
                    onUpdate={setArticle}
                    readingTime={calculateReadingTime()}
                    blockCount={blocks.length}
                  />
                )}
                {activeTab === 'seo' && (
                  <SEOSettings
                    seoData={seoData}
                    onUpdate={setSeoData}
                    article={article}
                  />
                )}
                {activeTab === 'publishing' && (
                  <PublishingOptions
                    article={article}
                    onUpdate={setArticle}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogEditor;