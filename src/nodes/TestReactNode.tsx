import type { NodeKey, SerializedLexicalNode, LexicalNode, Spread,  EditorConfig,} from 'lexical';
import { DecoratorNode,  } from 'lexical';
//import { Question } from '@/components/questions';
import { Counter } from '@/components/Counter';
import { nanoid } from 'nanoid'
import type { ReactNode } from 'react';
import type {Option} from '@/types'


export type SerializedTestReactNode = Spread<
  {
    question: string;
    options: Option[];
    answer: string | undefined;
  },
  SerializedLexicalNode
>;

export class TestReactNode extends DecoratorNode<ReactNode> {
	__question: string;
  __options: Option[];
  __answer:  string | undefined;
  
 
  constructor( { question, options, answer }: {question: string, options: Option[], answer?: string }, key?: NodeKey) {
    super(key);
    this.__question = question;
    this.__options = options;
    this.__answer = answer;
  }
  
  static getType(): string {
    return 'testreactnode';
  }
	static clone(node: TestReactNode): TestReactNode {
    // If any state needs to be set after construction, it should be
    // done by overriding the `afterCloneFrom` instance method.
    return new TestReactNode({question: node.__question, options: node.__options, answer: node.__answer}, node.__key);
  }
	static importJSON(serializedNode: SerializedTestReactNode): TestReactNode {
    return $createTestReactNode(serializedNode).updateFromJSON(serializedNode);
  }
  exportJSON(): SerializedTestReactNode {
    return {
      answer: this.__answer,
      question: this.__question,
      options: this.__options,
      ...super.exportJSON(),
      
    };
  }
  
  
	 createDOM(_config: EditorConfig): HTMLElement {
    const dom = document.createElement('div');
    dom.className = 'testreactnode';
    dom.style.width='400px';
  
    dom.style.border = "2px solid green";
    return dom;
  }
  updateDOM(): boolean {
    return false;
  }
  setQuestionText(text: string) {
    const self = this.getWritable();
    self.__question = text;
  }
  decorate( ): ReactNode {
    return (
      <Counter 
        answer={this.__answer}
        question={this.__question}
        options={this.__options}
        nodeKey={this.getKey()}
       
      />
    );
  }
  setQuestionAnswer(id: string) {
    const self = this.getWritable();
    self.__answer = id;
  }

  addOption() {
    const self = this.getWritable();
    self.__options = [...self.__options, {  text: "" , id: nanoid()}];
  }

  deleteOption(optionToDelete: Option) {
    const self = this.getWritable();
    self.__options = self.__options.filter(
      (option) => option !== optionToDelete
    );
  }

  setOptionText(concernedOption: Option, text: string) {
    const self = this.getWritable();
    self.__options = self.__options.map((option) =>
      option === concernedOption ? { ...option, text } : option
    );
  }

}


export function $createTestReactNode(params: {question: string, options: Option[], answer?: string }): TestReactNode {
  return new TestReactNode(params);
    
}
export function $isTestReactNode(
  node: LexicalNode | null | undefined,
): node is TestReactNode {
  return node instanceof TestReactNode;
}
