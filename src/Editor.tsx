// import {$getRoot, $getSelection} from 'lexical';
import {useState} from 'react';
import ToolbarPlugin from './plugins/ToolbarPlugin/ToolbarPlugin';
import {AutoFocusPlugin} from '@lexical/react/LexicalAutoFocusPlugin';
import {LexicalComposer} from '@lexical/react/LexicalComposer';
import {RichTextPlugin} from '@lexical/react/LexicalRichTextPlugin';
import {ContentEditable} from '@lexical/react/LexicalContentEditable';
import {HistoryPlugin} from '@lexical/react/LexicalHistoryPlugin';
import {LexicalErrorBoundary} from '@lexical/react/LexicalErrorBoundary';
import { ParagraphNode, TextNode } from 'lexical';
//import TreeViewPlugin from './plugins/TreeViewPlugin/TreeViewPlugin';
import { MyTagNode } from './nodes/MyTagNode';
import { TestReactNode } from '@/nodes/TestReactNode'
import {TablePlugin} from '@lexical/react/LexicalTablePlugin';
import {  TableNode, TableRowNode,
  // TableCellNode
  } from '@lexical/table';
import { TableCellNode } from './nodes/LexicalTableCellNode';
import TableCellResizer from './plugins/TableCellResizer';
import TableCellActionMenuPlugin from './plugins/TableActionMenuPlugin';
import { MySavePlugin } from './plugins/MySavePlugin';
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
  nodes: [ParagraphNode, TextNode, MyTagNode, 
    TestReactNode, TableNode, TableRowNode, TableCellNode ],
  theme: EdTheme,
  onError,
 };

export function Editor() {
  const [floatingAnchorElem, setFloatingAnchorElem] = useState<HTMLDivElement | null>(null);
  
  const onRef = (_floatingAnchorElem: HTMLDivElement) => {
    if (_floatingAnchorElem !== null) {
      setFloatingAnchorElem(_floatingAnchorElem);
    }
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className={styles.EdContainer}>
        <ToolbarPlugin />
        <div className={styles.EdInner}>
          <RichTextPlugin
            contentEditable={(
              <div className="editor" ref={onRef}>
                <ContentEditable
                className={styles.EdInput}
                aria-placeholder={'Enter some text...'}
                placeholder={<div className={styles.EdPlaceholder}>Просто хрень...</div>}
              />
              </div>
            )
             
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <AutoFocusPlugin />
          
          <TablePlugin />
          <TableCellResizer />
          {floatingAnchorElem && (
            <>
              <TableCellActionMenuPlugin
                anchorElem={floatingAnchorElem}
                cellMerge={true}
              />
            </>
          )}
        </div>
      </div>
      <MySavePlugin />
    </LexicalComposer>
  );
}
