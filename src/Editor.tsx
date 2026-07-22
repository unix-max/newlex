// import {$getRoot, $getSelection} from 'lexical';
// import {useEffect} from 'react';
import ToolbarPlugin from './plugins/ToolbarPlugin/ToolbarPlugin';
import {AutoFocusPlugin} from '@lexical/react/LexicalAutoFocusPlugin';
import {LexicalComposer} from '@lexical/react/LexicalComposer';
import {RichTextPlugin} from '@lexical/react/LexicalRichTextPlugin';
import {ContentEditable} from '@lexical/react/LexicalContentEditable';
import {HistoryPlugin} from '@lexical/react/LexicalHistoryPlugin';
import {LexicalErrorBoundary} from '@lexical/react/LexicalErrorBoundary';
import { ParagraphNode, TextNode } from 'lexical';
import TreeViewPlugin from './plugins/TreeViewPlugin/TreeViewPlugin';
import { MyTagNode } from './nodes/MyTagNode';
import { TestReactNode } from '@/nodes/TestReactNode'
import EdTheme from'./themes/EdTheme'
import styles from './editor.module.css'



// Catch any errors that occur during Lexical updates and log them
// or throw them as needed. If you don't throw them, Lexical will
// try to recover gracefully without losing user data.
function onError(error: Error) {
  console.error(error);
}
const initialConfig = {
  namespace: 'MyEditor',
  nodes: [ParagraphNode, TextNode, MyTagNode, TestReactNode ],
  theme: EdTheme,
  onError,
 };

export function Editor() {

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className={styles.EdContainer}>
        <ToolbarPlugin />
        <div className={styles.EdInner}>
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                className={styles.EdInput}
                aria-placeholder={'Enter some text...'}
                placeholder={<div className={styles.EdPlaceholder}>Просто хрень...</div>}
              />
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <AutoFocusPlugin />
          <TreeViewPlugin />
        </div>
      </div>
    </LexicalComposer>
  );
}
