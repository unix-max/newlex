import type { NodeKey, SerializedTextNode, Spread, EditorConfig,} from 'lexical';
import { TextNode } from 'lexical';

export type SerializedMyNode = Spread<
  {
    uniId: string;
  },
  SerializedTextNode
>;

export class MyNode extends TextNode {
	__uniId: string;

  static getType(): string {
    return 'mynode';
  }
	static clone(node: MyNode): MyNode {
    // If any state needs to be set after construction, it should be
    // done by overriding the `afterCloneFrom` instance method.
    return new MyNode(node.__uniId, node.__key);
  }
	static importJSON(node: MyNode): MyNode {
    return new MyNode().updateFromJSON(serializedNode);
  }
	constructor(uniId: string = '', key?: NodeKey) {
    super(key);
    this.__uniId = uniId;
  }
}