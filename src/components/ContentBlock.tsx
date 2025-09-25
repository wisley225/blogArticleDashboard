import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Trash2, Image as ImageIcon, Copy, Play, AlertCircle, CheckCircle, Info, AlertTriangle, Plus, Minus } from 'lucide-react';
import { BlockData } from './BlogEditor';

interface ContentBlockProps {
  block: BlockData;
  onUpdate: (updates: Partial<BlockData>) => void;
  onDelete: () => void;
  onMove: (direction: 'up' | 'down') => void;
  onDuplicate: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}

const ContentBlock: React.FC<ContentBlockProps> = ({
  block,
  onUpdate,
  onDelete,
  onMove,
  onDuplicate,
  canMoveUp,
  canMoveDown
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate image upload - in real app, upload to server
      const imageUrl = URL.createObjectURL(file);
      onUpdate({ imageUrl, imageAlt: file.name });
    }
  };

  const addTableRow = () => {
    if (block.tableData) {
      const newRow = new Array(block.tableData[0]?.length || 2).fill('');
      onUpdate({ tableData: [...block.tableData, newRow] });
    }
  };

  const addTableColumn = () => {
    if (block.tableData) {
      const newTableData = block.tableData.map(row => [...row, '']);
      onUpdate({ tableData: newTableData });
    }
  };

  const updateTableCell = (rowIndex: number, colIndex: number, value: string) => {
    if (block.tableData) {
      const newTableData = [...block.tableData];
      newTableData[rowIndex][colIndex] = value;
      onUpdate({ tableData: newTableData });
    }
  };

  const addGalleryImage = () => {
    const imageUrl = prompt('URL de l\'image:');
    const imageAlt = prompt('Texte alternatif:');
    if (imageUrl) {
      const newImages = [...(block.galleryImages || []), { url: imageUrl, alt: imageAlt || '' }];
      onUpdate({ galleryImages: newImages });
    }
  };

  const removeGalleryImage = (index: number) => {
    if (block.galleryImages) {
      const newImages = block.galleryImages.filter((_, i) => i !== index);
      onUpdate({ galleryImages: newImages });
    }
  };

  const renderBlockContent = () => {
    switch (block.type) {
      case 'title':
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Niveau :</label>
              <select
                value={block.level || 2}
                onChange={(e) => onUpdate({ level: parseInt(e.target.value) })}
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value={1}>H1</option>
                <option value={2}>H2</option>
                <option value={3}>H3</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Tapez votre titre..."
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              className={`w-full font-bold border-none outline-none resize-none ${
                block.level === 1 ? 'text-2xl' : 
                block.level === 2 ? 'text-xl' : 'text-lg'
              }`}
            />
          </div>
        );

      case 'paragraph':
        return (
          <textarea
            placeholder="Écrivez votre paragraphe..."
            value={block.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            rows={4}
            className="w-full text-gray-700 border-none outline-none resize-none"
          />
        );

      case 'image':
        return (
          <div className="space-y-4">
            {block.imageUrl ? (
              <div className="relative">
                <img
                  src={block.imageUrl}
                  alt={block.imageAlt || 'Image'}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <button
                  onClick={() => onUpdate({ imageUrl: '', imageAlt: '' })}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <ImageIcon className="w-8 h-8 mb-4 text-gray-500" />
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Cliquez pour télécharger</span> une image
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
            <input
              type="text"
              placeholder="Texte alternatif de l'image..."
              value={block.imageAlt || ''}
              onChange={(e) => onUpdate({ imageAlt: e.target.value })}
              className="w-full text-sm text-gray-600 border-none outline-none"
            />
          </div>
        );

      case 'quote':
        return (
          <div className="border-l-4 border-blue-500 pl-4">
            <textarea
              placeholder="Écrivez votre citation..."
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              rows={3}
              className="w-full text-gray-700 italic border-none outline-none resize-none"
            />
          </div>
        );

      case 'list':
        return (
          <textarea
            placeholder="• Premier élément&#10;• Deuxième élément&#10;• Troisième élément"
            value={block.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            rows={4}
            className="w-full text-gray-700 border-none outline-none resize-none font-mono"
          />
        );

      case 'code':
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Langage :</label>
              <select
                value={block.language || 'javascript'}
                onChange={(e) => onUpdate({ language: e.target.value })}
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="json">JSON</option>
                <option value="bash">Bash</option>
                <option value="sql">SQL</option>
              </select>
            </div>
            <textarea
              placeholder="Tapez votre code..."
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              rows={8}
              className="w-full text-sm font-mono bg-gray-900 text-green-400 border border-gray-300 rounded p-3 resize-none"
            />
          </div>
        );

      case 'video':
        return (
          <div className="space-y-4">
            <input
              type="url"
              placeholder="URL de la vidéo (YouTube, Vimeo, etc.)"
              value={block.videoUrl || ''}
              onChange={(e) => onUpdate({ videoUrl: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {block.videoUrl && (
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <Play className="h-12 w-12 text-gray-400" />
                <span className="ml-2 text-gray-500">Aperçu vidéo</span>
              </div>
            )}
            <textarea
              placeholder="Description de la vidéo (optionnel)"
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              rows={2}
              className="w-full text-sm text-gray-600 border border-gray-300 rounded p-2 resize-none"
            />
          </div>
        );

      case 'divider':
        return (
          <div className="py-4">
            <hr className="border-gray-300" />
            <p className="text-center text-sm text-gray-500 mt-2">Séparateur de section</p>
          </div>
        );

      case 'table':
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <button
                onClick={addTableRow}
                className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              >
                <Plus className="h-3 w-3 mr-1 inline" />
                Ligne
              </button>
              <button
                onClick={addTableColumn}
                className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              >
                <Plus className="h-3 w-3 mr-1 inline" />
                Colonne
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300">
                <tbody>
                  {block.tableData?.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, colIndex) => (
                        <td key={colIndex} className="border border-gray-300 p-1">
                          <input
                            type="text"
                            value={cell}
                            onChange={(e) => updateTableCell(rowIndex, colIndex, e.target.value)}
                            className="w-full px-2 py-1 text-sm border-none outline-none"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Type :</label>
              <select
                value={block.calloutType || 'info'}
                onChange={(e) => onUpdate({ calloutType: e.target.value as 'info' | 'warning' | 'success' | 'error' })}
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value="info">Information</option>
                <option value="warning">Attention</option>
                <option value="success">Succès</option>
                <option value="error">Erreur</option>
              </select>
            </div>
            <div className={`p-4 rounded-lg border-l-4 ${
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
                <textarea
                  placeholder="Contenu de l'encadré..."
                  value={block.content}
                  onChange={(e) => onUpdate({ content: e.target.value })}
                  rows={3}
                  className="flex-1 bg-transparent border-none outline-none resize-none"
                />
              </div>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Galerie d'images</span>
              <button
                onClick={addGalleryImage}
                className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              >
                <Plus className="h-3 w-3 mr-1 inline" />
                Ajouter
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {block.galleryImages?.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-24 object-cover rounded border"
                  />
                  <button
                    onClick={() => removeGalleryImage(index)}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
            {(!block.galleryImages || block.galleryImages.length === 0) && (
              <div className="text-center py-8 text-gray-500">
                Aucune image dans la galerie
              </div>
            )}
          </div>
        );

      case 'embed':
        return (
          <div className="space-y-3">
            <textarea
              placeholder="Code d'intégration (iframe, script, etc.)"
              value={block.embedCode || ''}
              onChange={(e) => onUpdate({ embedCode: e.target.value })}
              rows={4}
              className="w-full text-sm font-mono border border-gray-300 rounded p-3 resize-none"
            />
            <textarea
              placeholder="Description de l'élément intégré (optionnel)"
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              rows={2}
              className="w-full text-sm text-gray-600 border border-gray-300 rounded p-2 resize-none"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Block Controls */}
      {isHovered && (
        <div className="absolute top-4 right-4 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded shadow-lg p-1">
          <button
            onClick={() => onMove('up')}
            disabled={!canMoveUp}
            className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-100"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            onClick={() => onMove('down')}
            disabled={!canMoveDown}
            className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded hover:bg-gray-100"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
          <button
            onClick={onDuplicate}
            className="p-1 text-gray-400 hover:text-blue-500 rounded hover:bg-gray-100"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={onDelete}
            className="p-1 text-gray-400 hover:text-red-500 rounded hover:bg-gray-100"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Block Type Label */}
      <div className="mb-3">
        <span className="inline-block px-2 py-1 text-xs font-medium text-gray-500 bg-gray-100 rounded">
          {block.type === 'title' ? 'Titre' :
           block.type === 'paragraph' ? 'Paragraphe' :
           block.type === 'image' ? 'Image' :
           block.type === 'quote' ? 'Citation' :
           block.type === 'list' ? 'Liste' :
           block.type === 'code' ? 'Code' :
           block.type === 'video' ? 'Vidéo' :
           block.type === 'divider' ? 'Séparateur' :
           block.type === 'table' ? 'Tableau' :
           block.type === 'callout' ? 'Encadré' :
           block.type === 'gallery' ? 'Galerie' :
           block.type === 'embed' ? 'Intégration' :
           block.type}
        </span>
      </div>

      {/* Block Content */}
      {renderBlockContent()}
    </div>
  );
};

export default ContentBlock;