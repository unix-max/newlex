import { TableCellNode } from "@lexical/table";
import {
  $applyNodeReplacement,
  //$createParagraphNode,
  //$getDocument,
  //$isInlineElementOrDecoratorNode,
  //$isLineBreakNode,
  //$isTextNode,
  //$setDirectionFromDOM,
  //addClassNamesToElement,
  //type DOMConversionOutput,
  type DOMExportOutput,
  type EditorConfig,
  //ElementNode,
  isHTMLElement,
  type LexicalEditor,
  type LexicalNode,
  type LexicalUpdateJSON,
  type NodeKey,
  //type ParagraphNode,
  type SerializedElementNode,
  type Spread,
} from 'lexical';

export const TableCellHeaderStates = {
  BOTH: 3,
  COLUMN: 2,
  NO_STATUS: 0,
  ROW: 1,
};

export type TableCellHeaderState =
  (typeof TableCellHeaderStates)[keyof typeof TableCellHeaderStates];


type MaybeArray<T> = T | T[] | undefined;
export type SerializedTableCellNode = Spread<
  {
		colSpan?: number;
    rowSpan?: number;
    headerState: TableCellHeaderState;
    width?: number;
    backgroundColor?: null | string;
    verticalAlign?: string;
    borderWidth: MaybeArray<number>;
    borderStyle: MaybeArray<string>;
    borderColor: MaybeArray<string>;

  },
  SerializedElementNode
>;
export class MyTableCellNode extends TableCellNode {
     /** @internal */
  __borderWidth: MaybeArray<number>;
  /** @internal */
  __borderStyle: MaybeArray<string>
  /** @internal */
	__borderColor: MaybeArray<string>;

	$config() {
    return this.config('mytablecell', {
      extends: TableCellNode,
  
    });
  }


  afterCloneFrom(node: this): void {
    super.afterCloneFrom(node);
    this.__borderWidth = node.__borderWidth;
    this.__borderStyle = node.__borderStyle;
		this.__borderColor = node.__borderColor;
  }
	
	updateFromJSON(
    serializedNode: LexicalUpdateJSON<SerializedTableCellNode>,
  ): this {
    return super
      .updateFromJSON(serializedNode)
      .setBorderWidth(serializedNode.borderWidth)
      .setBorderStyle(serializedNode.borderStyle)
      .setBorderColor(serializedNode.borderColor);
  }
	
	constructor(
    headerState = TableCellHeaderStates.NO_STATUS,
    colSpan = 1,
    width?: number,
		borderWidth?: MaybeArray<number>,
		borderStyle?: MaybeArray<string>,
		borderColor?:MaybeArray<string>,
    key?: NodeKey,
  ) {
    super(headerState, colSpan, width, key);
    this.__borderWidth = borderWidth;
    this.__borderStyle = borderStyle;
    this.__borderColor = borderColor;

  }
	arrToCss<T>(val:MaybeArray<T>, separator: string): string {
		return Array.isArray(val) ?
			val.join(`${separator}`) : `${val}separator`;
	}
	 createDOM(config: EditorConfig): HTMLTableCellElement {
    const element = super.createDOM(config)
    if (this.__borderWidth) {
			element.style.borderWidth = this.arrToCss(this.__borderWidth, 'px ');
    }
    if (this.__borderStyle) {
      element.style.borderStyle = this.arrToCss(this.__borderStyle, ' ');
    }
    if (this.__borderColor) {
      element.style.borderColor = this.arrToCss(this.__borderColor, ' ');
    }
    return element;
  }
	
	exportDOM(editor: LexicalEditor): DOMExportOutput {
		const output = super.exportDOM(editor);
		if (isHTMLElement(output.element)) {
			const element = output.element as HTMLTableCellElement;
			if (this.__borderWidth || this.__borderStyle || this.__borderColor)
				element.style.border = "";
			if (this.__borderWidth) {
				element.style.borderWidth = this.arrToCss(this.__borderWidth, 'px ');
			}
			if (this.__borderStyle) {
				element.style.borderStyle = this.arrToCss(this.__borderStyle, ' ');
			}
			if (this.__borderColor) {
				element.style.borderColor = this.arrToCss(this.__borderColor, ' ');
			}
		}
		return output;
	}
	
	updateDOM(prevNode: this): boolean {
    return (
			super.updateDOM(prevNode) ||
      prevNode.__borderWidth !== this.__borderWidth ||
      prevNode.__borderStyle !== this.__borderStyle ||
      prevNode.__borderColor !== this.__borderColor
    );
  }

	exportJSON(): SerializedTableCellNode {
    return {
      ...super.exportJSON(),
      borderWidth: this.getBorderWidth(),
      borderStyle: this.getBorderStyle(),
      borderColor: this.getBorderColor(),
    };
  }
	getBorderWidth(): MaybeArray<number> {
    return this.getLatest().__borderWidth;
  }
	
	setBorderWidth(borderWidth: MaybeArray<number>): this {
    const self = this.getWritable();
    self.__borderWidth = borderWidth;
    return self;
  }

	getBorderStyle(): MaybeArray<string> {
    return this.getLatest().__borderStyle;
  }
	
	setBorderStyle(borderStyle: MaybeArray<string>): this {
    const self = this.getWritable();
    self.__borderStyle = borderStyle;
    return self;
  }

	getBorderColor(): MaybeArray<string> {
    return this.getLatest().__borderColor;
  }
	
	setBorderColor(borderColor: MaybeArray<string>): this {
    const self = this.getWritable();
    self.__borderColor = borderColor;
    return self;
  }

}

export function $createMyTableCellNode(
  headerState: TableCellHeaderState = TableCellHeaderStates.NO_STATUS,
  colSpan = 1,
  width?: number,
	borderWidth?: MaybeArray<number>,
		borderStyle?: MaybeArray<string>,
		borderColor?:MaybeArray<string>,
): TableCellNode {
  return $applyNodeReplacement(new MyTableCellNode(headerState,
		colSpan, width, borderWidth, borderStyle, borderColor));
}
export function $isMyTableCellNode(
  node: LexicalNode | null | undefined,
): node is MyTableCellNode {
  return node instanceof MyTableCellNode;
}