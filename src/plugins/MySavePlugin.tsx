import type {JSX} from 'react';
import {useLexicalComposerContext} from '@lexical/react/LexicalComposerContext';

export function MySavePlugin(): JSX.Element {
  const [editor] = useLexicalComposerContext();
  const onSave =() => {
    const editorState = editor.getEditorState();
    //const jsonString = JSON.stringify(editorState.toJSON());
    console.log(editorState)
  }
  return (
    <>
    <button onClick={onSave}> Записать</button>
    </>
  )
}