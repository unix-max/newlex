/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */
import {useLexicalComposerContext} from '@lexical/react/LexicalComposerContext';
import {mergeRegister} from '@lexical/utils';
import {
  type LexicalCommand,
  $getSelection,
  $isRangeSelection,
  $insertNodes,
  createCommand,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_LOW,
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
} from 'lexical';
import { INSERT_TABLE_COMMAND } from '@lexical/table';
import { IconTablePlus } from '@tabler/icons-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import styles from './ToolbarPlugin.module.css';

import { $createMyTagNode } from '../../nodes/MyTagNode';
import { $createTestReactNode } from '@/nodes/TestReactNode'

function Divider() {
  return <div className={styles.divider} />;
}
const INSERT_MY_TAG_NODE: LexicalCommand<string> = createCommand('INSERT_MY_TAG_NODE');


export default function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const toolbarRef = useRef(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);

  const $updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      // Update text format
      setIsBold(selection.hasFormat('bold'));
      setIsItalic(selection.hasFormat('italic'));
      setIsUnderline(selection.hasFormat('underline'));
      setIsStrikethrough(selection.hasFormat('strikethrough'));
    }
  }, []);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({editorState}) => {
        editorState.read(
          () => {
            $updateToolbar();
          },
          {editor},
        );
      }),
      editor.registerCommand(
        INSERT_MY_TAG_NODE,
        (_payload, _newEditor) => {
            console.log(_payload)
          _newEditor.update(() => {
            const node = $createMyTagNode("Привет", _payload);
            $insertNodes([node]);
            console.log(_newEditor.getEditorState().toJSON());
          });
          return false;
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        (_payload, _newEditor) => {
          $updateToolbar();
          return false;
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        payload => {
          setCanUndo(payload);
          return false;
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        payload => {
          setCanRedo(payload);
          return false;
        },
        COMMAND_PRIORITY_LOW,
      ),
    );
  }, [editor, $updateToolbar]);

  const onAddQuestion = () => {
    editor.update(() => {
      const node = $createTestReactNode({
        question: "What?",
        options: [
          { id: "1", text: "Option 1" },
          { id: "2", text: "Option 2" },
        ],
      });
      $insertNodes([node]);
    });
  };
   
  return (
    <div className={styles.toolbar} ref={toolbarRef}>
      <button
        disabled={!canUndo}
        onClick={() => {
          editor.dispatchCommand(UNDO_COMMAND, undefined);
        }}
        className={`${styles.tbItem} ${styles.spaced}`}
        aria-label="Undo">
        <i className={`${styles.format} ${styles.undo}`} />
      </button>
      <button
        disabled={!canRedo}
        onClick={() => {
          editor.dispatchCommand(REDO_COMMAND, undefined);
        }}
        className={styles.tbItem}
        aria-label="Redo">
        <i className={`${styles.format} ${styles.redo}`} />
      </button>
      <Divider />
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
        }}
        className={`${styles.tbItem} ${styles.spaced} ${isBold ? styles.active : ''}`}
        aria-label="Format Bold">
        <i className={`${styles.format} ${styles.bold}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
        }}
        className={`${styles.tbItem} ${styles.spaced} ${isItalic ? styles.active : ''}`}
        aria-label="Format Italics">
        <i className={`${styles.format} ${styles.italic}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
        }}
        className={`${styles.tbItem} ${styles.spaced} ${isUnderline ? styles.active : ''}`}
        aria-label="Format Underline">
        <i className={`${styles.format} ${styles.underline}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough');
        }}
        className={`${styles.tbItem} ${styles.spaced} ${isStrikethrough ? styles.active : ''}`}
        aria-label="Format Strikethrough">
        <i className={`${styles.format} ${styles.strikethrough}`} />
      </button>
      <Divider />
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left');
        }}
        className={`${styles.tbItem} ${styles.spaced}`}
        aria-label="Left Align">
        <i className={`${styles.format} ${styles['left-align']}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'center');
        }}
        className={`${styles.tbItem} ${styles.spaced}`}
        aria-label="Center Align">
        <i className={`${styles.format} ${styles['center-align']}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'right');
        }}
        className={`${styles.tbItem} ${styles.spaced}`}
        aria-label="Right Align">
        <i className={`${styles.format} ${styles['right-align']}`} />
      </button>
      <button
        onClick={() => {
          editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'justify');
        }}
        className={styles.tbItem}
        aria-label="Justify Align">
        <i className={`${styles.format} ${styles['justify-align']}`} />
      </button>{' '}
      <Divider />
      <button
        onClick={() => {
          editor.dispatchCommand(INSERT_MY_TAG_NODE, 'red');
        }}
        className={styles.tbItem}
        aria-label="Justify Align">
        <i className={`${styles.format} ${styles['justify-align']}`} />
      </button>{' '}
      <button
        onClick={onAddQuestion}
        className={styles.tbItem}
        aria-label="Justify Align">
        <i className={`${styles.format} ${styles['justify-align']}`} />
      </button>{' '}
        <Divider />
      <button
        onClick={() => editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: String(3), includeHeaders: true, rows: String(3)})}
        className={styles.tbItem}
        aria-label="Insert table">
          <IconTablePlus stroke={1.5} size={20}/>
      </button>
    </div>
  );
}
