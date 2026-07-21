/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */

import type {EditorThemeClasses} from 'lexical';

import styles from './EdTheme.module.css';
//console.log(styles)

const theme: EditorThemeClasses = {
  autocomplete: styles.EdTheme_autocomplete,
  blockCursor: styles.EdTheme_blockCursor,
  characterLimit: styles.EdTheme_characterLimit,
  code: styles.EdTheme_code,
  codeHighlight: {
    atrule: styles.EdTheme_tokenAttr,
    attr: styles.EdTheme_tokenAttr,
    boolean: styles.EdTheme_tokenProperty,
    builtin: styles.EdTheme_tokenSelector,
    cdata: styles.EdTheme_tokenComment,
    char: styles.EdTheme_tokenSelector,
    class: styles.EdTheme_tokenFunction,
    'class-name': styles.EdTheme_tokenFunction,
    comment: styles.EdTheme_tokenComment,
    constant: styles.EdTheme_tokenProperty,
    deleted: styles.EdTheme_tokenDeleted,
    doctype: styles.EdTheme_tokenComment,
    entity: styles.EdTheme_tokenOperator,
    function: styles.EdTheme_tokenFunction,
    important: styles.EdTheme_tokenVariable,
    inserted: styles.EdTheme_tokenInserted,
    keyword: styles.EdTheme_tokenAttr,
    namespace: styles.EdTheme_tokenVariable,
    number: styles.EdTheme_tokenProperty,
    operator: styles.EdTheme_tokenOperator,
    prolog: styles.EdTheme_tokenComment,
    property: styles.EdTheme_tokenProperty,
    punctuation: styles.EdTheme_tokenPunctuation,
    regex: styles.EdTheme_tokenVariable,
    selector: styles.EdTheme_tokenSelector,
    string: styles.EdTheme_tokenSelector,
    symbol: styles.EdTheme_tokenProperty,
    tag: styles.EdTheme_tokenProperty,
    unchanged: styles.EdTheme_tokenUnchanged,
    url: styles.EdTheme_tokenOperator,
    variable: styles.EdTheme_tokenVariable,
  },
  embedBlock: {
    base: styles.EdTheme_embedBlock,
    focus: styles.EdTheme_embedBlockFocus,
  },
  hashtag: styles.EdTheme_hashtag,
  heading: {
    h1: styles.EdTheme_h1,
    h2: styles.EdTheme_h2,
    h3: styles.EdTheme_h3,
    h4: styles.EdTheme_h4,
    h5: styles.EdTheme_h5,
    h6: styles.EdTheme_h6,
  },
  hr: styles.EdTheme_hr,
  hrSelected: styles.EdTheme_hrSelected,
  image: styles.EdTheme_EdIimage,
  indent: styles.EdTheme_indent,
  layoutContainer: styles.EdTheme_layoutContainer,
  layoutItem: styles.EdTheme_layoutItem,
  link: styles.EdTheme_link,
  list: {
    checklist: styles.EdTheme_checklist,
    listitem: styles.EdTheme_listItem,
    listitemChecked: styles.EdTheme_listItemChecked,
    listitemUnchecked: styles.EdTheme_listItemUnchecked,
    nested: {
      listitem: styles.EdTheme_nestedListItem,
    },
    olDepth: [
      styles.EdTheme_ol1,
      styles.EdTheme_ol2,
      styles.EdTheme_ol3,
      styles.EdTheme_ol4,
      styles.EdTheme_ol5,
    ],
    ul: styles.EdTheme_ul,
  },
  mark: styles.EdTheme_mark,
  markOverlap: styles.EdTheme_markOverlap,
  paragraph: styles.EdTheme_paragraph,
  quote: styles.EdTheme_quote,
  ruby: styles.EdTheme_ruby,
  specialText: styles.EdTheme_specialText,
  tab: styles.EdTheme_tabNode,
  table: styles.EdTheme_table,
  tableAddColumns: styles.EdTheme_tableAddColumns,
  tableAddRows: styles.EdTheme_tableAddRows,
  tableAlignment: {
    center: styles.EdTheme_tableAlignmentCenter,
    right: styles.EdTheme_tableAlignmentRight,
  },
  tableCell: styles.EdTheme_tableCell,
  tableCellActionButton: styles.EdTheme_tableCellActionButton,
  tableCellActionButtonContainer:
    styles.EdTheme_tableCellActionButtonContainer,
  tableCellHeader: styles.EdTheme_tableCellHeader,
  tableCellResizer: styles.EdTheme_tableCellResizer,
  tableCellSelected: styles.EdTheme_tableCellSelected,
  tableFrozenColumn: styles.EdTheme_tableFrozenColumn,
  tableFrozenRow: styles.EdTheme_tableFrozenRow,
  tableRowStriping: styles.EdTheme_tableRowStriping,
  tableScrollableWrapper: styles.EdTheme_tableScrollableWrapper,
  tableSelected: styles.EdTheme_tableSelected,
  tableSelection: styles.EdTheme_tableSelection,
  text: {
    bold: styles.EdTheme_textBold,
    capitalize: styles.EdTheme_textCapitalize,
    code: styles.EdTheme_textCode,
    highlight: styles.EdTheme_textHighlight,
    italic: styles.EdTheme_textItalic,
    lowercase: styles.EdTheme_textLowercase,
    strikethrough: styles.EdTheme_textStrikethrough,
    subscript: styles.EdTheme_textSubscript,
    superscript: styles.EdTheme_textSuperscript,
    underline: styles.EdTheme_textUnderline,
    underlineStrikethrough: styles.EdTheme_textUnderlineStrikethrough,
    uppercase: styles.EdTheme_textUppercase,
  },
};

export default theme;
