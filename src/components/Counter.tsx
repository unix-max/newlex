//import  { useState } from 'react';
import { $getNodeByKey, type NodeKey } from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $isTestReactNode, TestReactNode } from "../nodes/TestReactNode";
import type {Option} from '@/types'
import styles from './styles.module.css'

export  function Counter({question, options, answer, nodeKey,}: { question: string, options: Option[], answer: string | undefined,  nodeKey: NodeKey}) {
  const [editor] = useLexicalComposerContext();
  
  const updateNode = (cb:(node:TestReactNode) => void): void => {
    editor.update(()=> {
      const node = $getNodeByKey(nodeKey);
      if ($isTestReactNode(node)) {
        cb(node);
      }
    })
    
  }
console.log(options, answer, question)

  // 3. Render the UI
  return (
    <div style={{ border: "2px solid red" }}>
      <div className={styles.field}>
        <label>Введите вопрос: </label>
        <input 
          type="text"
          name="quistion" 
          value={question}
          placeholder="Question"
          onChange={(e) => {
            updateNode((node) => node.setQuestionText(e.target.value));
          }}/>
      </div>
      <div className={styles.field}>
        {options.map((option, ) => (
          <div key={option.id}>
            <input type="radio" name="opt" value={option.id} onChange={() => updateNode((node) => node.setQuestionAnswer(option.id))}/>
            <input type="text" value={option.text} key={option.id} 
              onChange={(e) => updateNode((node) => node.setOptionText(option, e.target.value))}
            />
            <button onClick={() => updateNode((node) => node.deleteOption(option))}>X</button>
          </div>  
          ))
        }
        <button  onClick={() => updateNode((node) => node.addOption())}>Добавить</button>
      </div>
    </div>
  );
}