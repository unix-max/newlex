import type { NodeKey, SerializedTextNode, LexicalNode, Spread, EditorConfig,} from 'lexical';
import { TextNode } from 'lexical';

export type SerializedMyNode = Spread<
  {
    uniId: string;
  },
  SerializedTextNode
>;

export class MyNode extends TextNode {
	__uniId: string;
  
  $config() {
    return this.config('mynode', {extends: TextNode});
  }
  
  constructor(uniId: string = '', key?: NodeKey) {
    super(key);
    this.__uniId = uniId;
  }
  
  static getType(): string {
    return 'mynode';
  }
	static clone(node: MyNode): MyNode {
    // If any state needs to be set after construction, it should be
    // done by overriding the `afterCloneFrom` instance method.
    return new MyNode(node.__uniId, node.__key);
  }
	static importJSON(serializedNode: SerializedMyNode): MyNode {
    return $createMyNode(serializedNode.uniId);
  }

  exportJSON(): SerializedMyNode {
    return {
      ...super.exportJSON(),
      uniId: this.__uniId,
    };
  }
	 createDOM(_config: EditorConfig): HTMLElement {
    const dom = document.createElement('span');
    dom.className = 'emoji-node';
    //dom.style.backgroundImage = `url('${BASE_EMOJI_URI}/${this.__unifiedID}.png')`;
    dom.innerText = this.__text;
    return dom;
  }
}

export function $createMyNode(uniId: string): MyNode {
  const node = new MyNode(uniId)
    // In token mode node can be navigated through character-by-character,
    // but are deleted as a single entity (not invdividually by character).
    // This also forces Lexical to create adjacent TextNode on user input instead of
    // modifying Emoji node as it now acts as immutable node.
    .setMode('token');

  return node;
}
export function $isMyNode(
  node: LexicalNode | null | undefined,
): node is MyNode {
  return node instanceof MyNode;
}
