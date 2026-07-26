import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Copy, RotateCcw, Check, Code2 } from 'lucide-react';
import toast from 'react-hot-toast';
import soundService from '../../services/soundService';

export default function CodeEditor({
  initialValue = '// Tapez votre code ici...\n',
  language = 'java',
  onChange,
  height = '300px',
  readOnly = false,
}) {
  const [code, setCode] = useState(initialValue);
  const [copied, setCopied] = useState(false);

  const handleEditorChange = (value) => {
    setCode(value || '');
    if (onChange) onChange(value || '');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copié dans le presse-papier !");
    soundService.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(initialValue);
    if (onChange) onChange(initialValue);
    toast.success("Éditeur réinitialisé.");
    soundService.playClick();
  };

  // Mapper le langage vers Monaco Editor
  const getMonacoLanguage = (lang) => {
    const l = lang?.toLowerCase() || '';
    if (l.includes('java')) return 'java';
    if (l.includes('php')) return 'php';
    if (l.includes('sql')) return 'sql';
    if (l.includes('yaml') || l.includes('ansible')) return 'yaml';
    if (l.includes('docker')) return 'dockerfile';
    return 'javascript';
  };

  return (
    <div className="rounded-2xl overflow-hidden border-2 border-[#2563eb]/40 shadow-lg bg-[#1e1e1e] space-y-0">
      
      {/* Header Éditeur Monaco */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#252526] border-b border-white/10 text-xs text-white">
        <div className="flex items-center gap-2 font-mono">
          <Code2 className="w-4 h-4 text-[#2563eb]" />
          <span className="font-bold uppercase tracking-wider text-[#2563eb]">
            Éditeur Monaco — {getMonacoLanguage(language)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors flex items-center gap-1 text-[11px]"
            title="Copier le code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copié" : "Copier"}</span>
          </button>

          {!readOnly && (
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors flex items-center gap-1 text-[11px]"
              title="Réinitialiser"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>Réinitialiser</span>
            </button>
          )}
        </div>
      </div>

      {/* Instance Monaco Editor */}
      <Editor
        height={height}
        language={getMonacoLanguage(language)}
        theme="vs-dark"
        value={code}
        onChange={handleEditorChange}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
        }}
      />

    </div>
  );
}
