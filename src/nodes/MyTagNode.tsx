import type { NodeKey, SerializedTextNode, LexicalUpdateJSON, LexicalNode, Spread, EditorConfig,} from 'lexical';
import { TextNode } from 'lexical';

export type SerializedMyTagNode = Spread<
  {
    color: string;
  },
  SerializedTextNode
>;

export class MyTagNode extends TextNode {
	__color: string;
  
  $config() {
    return this.config('mytagnode', {extends: TextNode});
  }
  
  constructor(text: string = '', color: string = '', key?: NodeKey) {
    super(text, key);
    this.__color = color;
  }
  
  static getType(): string {
    return 'mytagnode';
  }
	static clone(node: MyTagNode): MyTagNode {
    // If any state needs to be set after construction, it should be
    // done by overriding the `afterCloneFrom` instance method.
    return new MyTagNode(node.__text, node.__color, node.__key);
  }
	static importJSON(serializedNode: SerializedMyTagNode): MyTagNode {
    return $createMyTagNode(serializedNode.text).updateFromJSON(serializedNode);
  }
  updateFromJSON(
    serializedNode: LexicalUpdateJSON<SerializedMyTagNode>,
  ): this {
    const self = super.updateFromJSON(serializedNode);
    return typeof serializedNode.color === 'string'
      ? self.setColor(serializedNode.color)
      : self;
  }

  exportJSON(): SerializedMyTagNode {
    return {
      color: this.__color,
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
    dom.style.color = this.__color;
    dom.innerText = this.__text;
    return dom;
  }
   updateDOM(): boolean {
    return false;
  }
   setColor(color: string): this {
    // getWritable() creates a clone of the node
    // if needed, to ensure we don't try and mutate
    // a stale version of this node.
    const self = this.getWritable();
    self.__color = color;
    return self;
  }

  getColor(): string {
    // getLatest() ensures we are getting the most
    // up-to-date value from the EditorState.
    const self = this.getLatest();
    return self.__color;
  }
}


export function $createMyTagNode(text: string, color?: string): MyTagNode {
  const node = new MyTagNode(text, color)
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
