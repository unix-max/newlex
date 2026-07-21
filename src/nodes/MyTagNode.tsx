import type { NodeKey, SerializedTextNode, LexicalNode, Spread, EditorConfig,} from 'lexical';
import { TextNode } from 'lexical';

export type SerializedMyNode = Spread<
  {
    uniId: string;
  },
  SerializedTextNode
>;

export class MyTagNode extends TextNode {
	__uniId: string;
  
  $config() {
    return this.config('mytagnode', {extends: TextNode});
  }
  
  constructor(text: string = '', uniId: string = '', key?: NodeKey) {
    super(text, key);
    this.__uniId = uniId;
  }
  
  static getType(): string {
    return 'mynode';
  }
	static clone(node: MyTagNode): MyTagNode {
    // If any state needs to be set after construction, it should be
    // done by overriding the `afterCloneFrom` instance method.
    return new MyTagNode(node.__text, node.__uniId, node.__key);
  }
	static importJSON(serializedNode: SerializedMyNode): MyTagNode {
    return $createMyTagNode(serializedNode.text, serializedNode.uniId);
  }

  exportJSON(): SerializedMyNode {
    return {
      uniId: this.__uniId,
      ...super.exportJSON(),
      
    };
  }
	 createDOM(_config: EditorConfig): HTMLElement {
    const dom = document.createElement('span');
    dom.className = 'mynode';
     dom.style.background = "#f4f4f4";
    dom.style.padding = "4px 8px";
    dom.style.borderRadius = "18px";
    dom.style.border = "2px solid #aaa";
    dom.style.fontSize = "14px";
    dom.innerText = this.__text;
    return dom;
  }
   updateDOM(): boolean {
    return false;
  }
}

export function $createMyTagNode(text: string, uniId: string): MyTagNode {
  const node = new MyTagNode(text, uniId)
    // In token mode node can be navigated through character-by-character,
    // but are deleted as a single entity (not invdividually by character).
    // This also forces Lexical to create adjacent TextNode on user input instead of
    // modifying Emoji node as it now acts as immutable node.
    .setMode('token');

  return node;
}
export function $isMyTagNode(
  node: LexicalNode | null | undefined,
): node is MyTagNode {
  return node instanceof MyTagNode;
}
